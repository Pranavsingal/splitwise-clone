const Settlement =
    require("../models/Settlement");

const Expense = require("../models/Expense");

const Group = require("../models/Group");

exports.addExpense = async (req, res) => {

    try {

        const {

            title,
            amount,
            groupId

        } = req.body;

        const group = await Group.findById(
            groupId
        );

        if (!group) {

            return res.status(404).json({
                message: "Group not found"
            });
        }

        const expense = await Expense.create({

            title,

            amount,

            paidBy: req.user.id,

            group: groupId,

            splitBetween: group.members
        });

        group.expenses.push(
            expense._id
        );

        await group.save();

        res.status(201).json(
            expense
        );

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getGroupExpenses = async (req, res) => {

    try {

        const expenses =
            await Expense.find({

                group: req.params.groupId

            }).populate(
                "paidBy",
                "name email"
            );

        res.json(expenses);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.calculateBalances = async (req, res) => {

    try {

        const expenses = await Expense.find({

            group: req.params.groupId

        }).populate(
            "paidBy",
            "name"
        );

        const settlements =
            await Settlement.find({

                group: req.params.groupId

            });

        const balances = {};

        expenses.forEach((expense) => {

            const splitAmount =
                expense.amount /
                expense.splitBetween.length;

            expense.splitBetween.forEach((memberId) => {

                const member =
                    memberId.toString();

                if (!balances[member]) {

                    balances[member] = {

                        balance: 0,
                        name: ""
                    };
                }

                balances[member].balance -=
                    splitAmount;
            });

            const payer =
                expense.paidBy._id.toString();

            if (!balances[payer]) {

                balances[payer] = {

                    balance: 0,
                    name: expense.paidBy.name
                };
            }

            balances[payer].balance +=
                expense.amount;

            balances[payer].name =
                expense.paidBy.name;
        });

        settlements.forEach((settlement) => {

            const fromUser =
                settlement.fromUser.toString();

            const toUser =
                settlement.toUser.toString();

            if (balances[fromUser]) {

                balances[fromUser].balance +=
                    settlement.amount;
            }

            if (balances[toUser]) {

                balances[toUser].balance -=
                    settlement.amount;
            }
        });

        res.json(balances);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.settlePayment = async (req, res) => {

    try {

        const {

            fromUserId,
            toUserId,
            amount,
            groupId

        } = req.body;

        const settlement =
            await Settlement.create({

                fromUser: fromUserId,

                toUser: toUserId,

                amount,

                group: groupId
            });

        res.status(201).json(
            settlement
        );

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};