const Blog = require("../models/blog");

class blogController {
  async auhtorDashboardView(req, res) {
    const blog = await Blog.find();
    res.render("authorDashboard", {
      blog: blog,
    });
  }
  async createBlog(req, res) {
    try {
      const { title, content } = req.body;
      if (!title || !content) {
        return res.redirect("/author/view");
      }

      const blog = new Blog({
        title,
        content,
        // author: req.user.id,
      });

      await blog.save();

      return res.redirect("/author/view");
    } catch (err) {
      return res.redirect("/author/view");
    }
  }
  // Admin
  async getNotApproveBlog(req, res) {
    const blog = await Blog.find();
    return res.render("adminDashboard", {
      data: blog,
    });
  }

  async approveBlog(req, res) {
    try {
      const id = req.params.id;
      const blog = await Blog.findByIdAndUpdate(
        id,
        { is_approve: true },
        { new: true },
      );
      return res.redirect("/admin/dashboard");
    } catch (err) {
      return res.redirect("/admin/dashboard");
    }
  }
  async deleteBlog(req, res) {
    try {
      const id = req.params.blogId;
      const blog = await Blog.findByIdAndDelete(id);
      return res.redirect("/admin/dashboard");
    } catch (err) {
      return res.redirect("/admin/dashbaord");
    }
  }
  // User
  async getApproveBlog(req, res) {
    const blog = await Blog.find({ is_approve: true });
    return res.render("frontend", {
      data: blog,
    });
  }
}

module.exports = new blogController();
