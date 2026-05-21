const Group = require("../models/Group");

const User = require("../models/User");
const Expense = require("../models/Expense");
const Settlement = require("../models/Settlement");

exports.createGroup = async (req, res) => {

    try {

        const { name } = req.body;

        const group = await Group.create({

            name,

            members: [req.user.id],

            createdBy: req.user.id
        });

        res.status(201).json(group);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getGroups = async (req, res) => {

    try {

        const groups = await Group.find({

            members: req.user.id

        });

        res.json(groups);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};
exports.deleteGroup = async (req, res) => {
    try {
        const group = await Group.findById(req.params.groupId);

        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            });
        }

        if (group.createdBy.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Only the group creator can delete this group"
            });
        }

        await Expense.deleteMany({ group: group._id });
        await Settlement.deleteMany({ group: group._id });
        await Group.findByIdAndDelete(group._id);

        res.json({
            message: "Group deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
exports.addMember = async (req, res) => {

    try {

        const {

            groupId,
            email

        } = req.body;

        const user =
            await User.findOne({
                email
            });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        const group =
            await Group.findById(groupId);

        if (!group) {

            return res.status(404).json({
                message: "Group not found"
            });
        }

        const alreadyMember =
            group.members.includes(
                user._id
            );

        if (alreadyMember) {

            return res.status(400).json({
                message:
                    "User already in group"
            });
        }

        group.members.push(user._id);

        await group.save();

        res.json({
            message:
                "Member added successfully"
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};

exports.getSingleGroup = async (req, res) => {

    try {

        const group =
            await Group.findById(

                req.params.groupId

            ).populate(
                "members",
                "name email"
            );

        if (!group) {

            return res.status(404).json({
                message: "Group not found"
            });
        }

        res.json(group);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });
    }
};