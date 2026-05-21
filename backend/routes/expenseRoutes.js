const express = require("express");

const router = express.Router();

const authMiddleware = require(
    "../middleware/authMiddleware"
);

const {

    addExpense,
    getGroupExpenses,
    calculateBalances,
    settlePayment

} = require(
    "../controllers/expenseController"
);

router.post(
    "/add",
    authMiddleware,
    addExpense
);

router.post(
    "/settle",
    authMiddleware,
    settlePayment
);

router.get(
    "/:groupId",
    authMiddleware,
    getGroupExpenses
);

router.get(
    "/balances/:groupId",
    authMiddleware,
    calculateBalances
);

module.exports = router;