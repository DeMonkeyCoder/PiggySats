// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract PiggySats {
    address public admin;
    uint256 public contributionAmount;
    address[] public participants;
    mapping(address => bool) public isParticipant;
    uint256 public currentCycle;
    uint256 public lastExecuteTime;
    uint256 public constant TERMINATE_DELAY = 30 days;
    mapping(address => uint256) public totalContributed;
    mapping(address => uint256) public totalWithdrawn;
    mapping(address => uint256) public entitlement;
    mapping(uint256 => mapping(address => bool)) public paidThisCycle;
    mapping(address => mapping(address => uint256)) public vouchedCycle; // voucher => beneficiary => cycle
    mapping(uint256 => mapping(address => mapping(address => bool))) public lockedVouches; // cycle => beneficiary => voucher => true if locked
    mapping(address => uint256) public pendingPenalty;
    bool public terminated;

    constructor(address[] memory _participants, uint256 _contributionAmount) {
        admin = msg.sender;
        contributionAmount = _contributionAmount;
        participants = _participants;
        for (uint256 i = 0; i < _participants.length; i++) {
            isParticipant[_participants[i]] = true;
        }
        currentCycle = 1;
        lastExecuteTime = block.timestamp;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    modifier onlyParticipant() {
        require(isParticipant[msg.sender], "Only participant");
        _;
    }

    modifier notTerminated() {
        require(!terminated, "Contract terminated");
        _;
    }

    function contribute() external payable onlyParticipant notTerminated {
        require(msg.value == contributionAmount, "Wrong amount");
        require(!paidThisCycle[currentCycle][msg.sender], "Already paid");
        paidThisCycle[currentCycle][msg.sender] = true;
        totalContributed[msg.sender] += msg.value;
    }

    function execute(address winner) external onlyAdmin notTerminated {
        require(isParticipant[winner], "Not participant");
        uint256 n = participants.length;
        for (uint256 i = 0; i < n; i++) {
            address user = participants[i];
            if (paidThisCycle[currentCycle][user]) {
                // Release locked vouches if paid
                for (uint256 j = 0; j < n; j++) {
                    address v = participants[j];
                    if (lockedVouches[currentCycle][user][v]) {
                        lockedVouches[currentCycle][user][v] = false;
                    }
                }
            } else {
                // Cover missing with locked vouches
                uint256 count = 0;
                for (uint256 j = 0; j < n; j++) {
                    address v = participants[j];
                    if (lockedVouches[currentCycle][user][v]) {
                        count++;
                    }
                }
                require(count > 0, "Insufficient vouches");
                uint256 penaltyPer = contributionAmount / count;
                uint256 remainder = contributionAmount % count;
                uint256 idx = 0;
                for (uint256 j = 0; j < n; j++) {
                    address v = participants[j];
                    if (lockedVouches[currentCycle][user][v]) {
                        uint256 penalty = penaltyPer + (idx < remainder ? 1 : 0);
                        pendingPenalty[v] += penalty;
                        lockedVouches[currentCycle][user][v] = false;
                        idx++;
                    }
                }
            }
        }
        // Credit the pot to winner, deducting any pending penalty
        uint256 pot = n * contributionAmount;
        uint256 add = pot - pendingPenalty[winner];
        entitlement[winner] += add;
        pendingPenalty[winner] = 0;
        // Advance cycle
        currentCycle++;
        lastExecuteTime = block.timestamp;
    }

    function vouch(address beneficiary, uint256 cycle) external onlyParticipant notTerminated {
        require(isParticipant[beneficiary], "Not participant");
        require(vouchedCycle[msg.sender][beneficiary] == 0, "Already vouching, revoke or change");
        require(cycle > currentCycle, "Must be future cycle");
        vouchedCycle[msg.sender][beneficiary] = cycle;
    }

    function changeVouch(address beneficiary, uint256 newCycle) external onlyParticipant notTerminated {
        uint256 oldCycle = vouchedCycle[msg.sender][beneficiary];
        require(oldCycle > 0, "Not vouching");
        require(newCycle > currentCycle, "Must be future cycle");
        if (oldCycle > currentCycle) {
            require(!lockedVouches[oldCycle][beneficiary][msg.sender], "Vouch is locked");
        }
        vouchedCycle[msg.sender][beneficiary] = newCycle;
    }

    function revokeVouch(address beneficiary) external onlyParticipant notTerminated {
        uint256 oldCycle = vouchedCycle[msg.sender][beneficiary];
        require(oldCycle > 0, "Not vouching");
        if (oldCycle > currentCycle) {
            require(!lockedVouches[oldCycle][beneficiary][msg.sender], "Vouch is locked");
        }
        vouchedCycle[msg.sender][beneficiary] = 0;
    }

    function getVouchAmount(address beneficiary) public view returns (uint256) {
        uint256 count = 0;
        uint256 n = participants.length;
        for (uint256 i = 0; i < n; i++) {
            address v = participants[i];
            uint256 c = vouchedCycle[v][beneficiary];
            if (c > currentCycle && !lockedVouches[c][beneficiary][v]) {
                count++;
            }
        }
        return count * contributionAmount;
    }

    function getLockedAmount(address beneficiary, uint256 cycle) public view returns (uint256) {
        uint256 count = 0;
        uint256 n = participants.length;
        for (uint256 i = 0; i < n; i++) {
            address v = participants[i];
            if (lockedVouches[cycle][beneficiary][v]) {
                count++;
            }
        }
        return count * contributionAmount;
    }

    function withdraw(uint256 amount) external onlyParticipant {
        if (terminated) {
            uint256 safe = totalContributed[msg.sender] > totalWithdrawn[msg.sender] ? totalContributed[msg.sender] - totalWithdrawn[msg.sender] : 0;
            require(amount <= safe, "Exceeds refund amount");
            totalWithdrawn[msg.sender] += amount;
            payable(msg.sender).transfer(amount);
        } else {
            uint256 available = entitlement[msg.sender] - totalWithdrawn[msg.sender];
            require(amount <= available, "Exceeds entitlement");
            uint256 safe = totalContributed[msg.sender] - totalWithdrawn[msg.sender];
            uint256 vouchAvailable = getVouchAmount(msg.sender);
            uint256 maxWithdraw = safe + vouchAvailable;
            require(amount <= maxWithdraw, "Exceeds safe + vouch");
            if (amount > safe) {
                uint256 extra = amount - safe;
                require(extra % contributionAmount == 0, "Extra must be multiple of contribution");
                uint256 units = extra / contributionAmount;
                uint256 lockedCount = 0;
                uint256 n = participants.length;
                for (uint256 i = 0; i < n; i++) {
                    address v = participants[i];
                    uint256 c = vouchedCycle[v][msg.sender];
                    if (c > currentCycle && !lockedVouches[c][msg.sender][v]) {
                        lockedVouches[c][msg.sender][v] = true;
                        lockedCount++;
                        if (lockedCount == units) break;
                    }
                }
                require(lockedCount == units, "Insufficient vouches");
            }
            totalWithdrawn[msg.sender] += amount;
            payable(msg.sender).transfer(amount);
        }
    }

    function terminate() external {
        if (msg.sender != admin) {
            require(block.timestamp - lastExecuteTime > TERMINATE_DELAY, "Not timed out");
        }
        terminated = true;
    }
}