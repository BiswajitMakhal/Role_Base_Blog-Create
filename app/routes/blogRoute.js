const express = require("express");

const blogController = require("../controller/blogController");
const authEJSController = require('../controller/authEJSController');
const checkAuth = require("../middleware/checkAuth");
const Router = express.Router();

// Author
Router.get("/author/view",checkAuth,authEJSController.AuthUserCheck, blogController.auhtorDashboardView);
Router.post("/author/create", blogController.createBlog);
// Admin
Router.get("/admin/dashboard",checkAuth,authEJSController.AuthUserCheck, blogController.getNotApproveBlog);
Router.post("/admin/blog/approve/:id", blogController.approveBlog);
Router.post('/admin/blog/delete/:blogId',blogController.deleteBlog);
// User
Router.get("/blogs/view",checkAuth,authEJSController.AuthUserCheck, blogController.getApproveBlog);
module.exports = Router;

