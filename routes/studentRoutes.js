/**
 * @swagger
 * tags:
 *   name: Students
 *   description: Student management API
 */
const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// routes protégées
/**
 * @swagger
 * /api/students:
 *   post:
 *     summary: Create a new student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - age
 *               - course
 *               - email
 *             properties:
 *               name:
 *                 type: string
 *                 example: Mary
 *               age:
 *                 type: integer
 *                 example: 20
 *               course:
 *                 type: string
 *                 example: Computer Science
 *               email:
 *                 type: string
 *                 example: mary@gmail.com
 *     responses:
 *       201:
 *         description: Student created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", auth, createStudent);

/**
 * @swagger
 * /api/students:
 *   get:
 *     summary: Get all students
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of students
 *       401:
 *         description: Unauthorized
 */
router.get("/", auth, getStudents);

/**
 * @swagger
 * /api/students/{id}:
 *   get:
 *     summary: Get student by ID
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 665abc123456
 *     responses:
 *       200:
 *         description: Student found
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized
 */
router.get("/:id", auth, getStudentById);

/**
 * @swagger
 * /api/students/{id}:
 *   put:
 *     summary: Update student information
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 665abc123456
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: John
 *               age:
 *                 type: integer
 *                 example: 22
 *               course:
 *                 type: string
 *                 example: Software Engineering
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *     responses:
 *       200:
 *         description: Student updated successfully
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized
 */
router.put("/:id", auth, updateStudent);

/**
 * @swagger
 * /api/students/{id}:
 *   delete:
 *     summary: Delete a student
 *     tags: [Students]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 665abc123456
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 *       401:
 *         description: Unauthorized
 */
router.delete("/:id", auth, deleteStudent);

module.exports = router;
