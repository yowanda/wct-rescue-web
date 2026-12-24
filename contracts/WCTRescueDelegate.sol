// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
    function transfer(address to, uint256 value) external returns (bool);
}

contract WCTRescueDelegate {
    address public immutable SPONSOR;

    constructor(address _sponsor) {
        SPONSOR = _sponsor;
    }

    function executeRescue(
        address stakingContract,
        bytes calldata withdrawCalldata,
        address wctToken,
        address recipient
    ) external {
        require(msg.sender == SPONSOR, "Only sponsor");

        (bool ok, ) = stakingContract.call(withdrawCalldata);
        require(ok, "Withdraw failed");

        uint256 bal = IERC20(wctToken).balanceOf(address(this));
        if (bal > 0) {
            require(IERC20(wctToken).transfer(recipient, bal), "Transfer failed");
        }
    }
}
