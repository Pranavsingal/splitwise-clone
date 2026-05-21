const express = require("express");

const router = express.Router();

const authMiddleware = require(
    "../middleware/authMiddleware"
);

const {

    createGroup,
    getGroups,
    addMember,
    getSingleGroup,
    deleteGroup

} = require(
    "../controllers/groupController"
);

router.post(
    "/create",
    authMiddleware,
    createGroup
);

router.get(
    "/",
    authMiddleware,
    getGroups
);

router.get(
    "/:groupId",
    authMiddleware,
    getSingleGroup
);

router.delete(
    "/:groupId",
    authMiddleware,
    deleteGroup
);

router.post(
    "/add-member",
    authMiddleware,
    addMember
);

module.exports = router;