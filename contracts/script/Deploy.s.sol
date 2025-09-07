// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import {PiggySats} from "../src/PiggySats.sol";

contract Deploy is Script {
    function run() external {
        // Load private key from environment variable
        uint256 pk = vm.envUint("PRIVATE_KEY");

        // Validate private key
        require(pk != 0, "Invalid private key: PRIVATE_KEY not set or invalid");

        // Derive deployer address
        address deployer = vm.addr(pk);
        require(deployer != address(0), "Invalid deployer address derived from private key");

        // Load contribution amount from environment variable (optional)
        uint256 contributionAmount = vm.envOr("CONTRIBUTION_AMOUNT", uint256(100));

        // Create participants array (single address for now)
        address[] memory participants = new address[](1);
        participants[0] = deployer;

        // Start broadcasting transactions
        vm.startBroadcast(pk);

        // Deploy PiggySats contract
        PiggySats piggySats = new PiggySats(participants, contributionAmount);

        // Stop broadcasting
        vm.stopBroadcast();

        // Log deployment details
        console.log("PiggySats deployed at:", address(piggySats));
        console.log("Deployer address:", deployer);
        console.log("Contribution amount:", contributionAmount);
    }
}