using AcademyManagementAPI.Data;
using AcademyManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AcademyManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StudentsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Students
        [HttpGet]
        public IActionResult GetAll()
        {
            var students = _context.Students.ToList();
            return Ok(students);
        }
        [HttpGet("{id}")]
        public IActionResult GetStudent(int id)
        {
            var student = _context.Students.Find(id);

            if (student == null)
                return NotFound("Student not found.");

            return Ok(student);
        }

        // POST: api/Students
        [HttpPost]
        public IActionResult AddStudent(Student student)
        {
            _context.Students.Add(student);
            _context.SaveChanges();

            return Ok(student);
        }

        // PUT: api/Students/5
        [HttpPut("{id}")]
        public IActionResult UpdateStudent(int id, Student updateStudent)
        {
            var student = _context.Students.Find(id);

            if (student == null)
                return NotFound("Student not found.");

            student.Name = updateStudent.Name;
            student.Email = updateStudent.Email;
            student.Course = updateStudent.Course;
            student.Age = updateStudent.Age;
            student.AdmissionDate = updateStudent.AdmissionDate;
            student.MobileNumber = updateStudent.MobileNumber;
            student.Address = updateStudent.Address;

            _context.SaveChanges();

            return Ok(student);
        }

        // DELETE: api/Students/5
        [HttpDelete("{id}")]
        public IActionResult DeleteStudent(int id)
        {
            var student = _context.Students.Find(id);

            if (student == null)
                return NotFound("Student not found.");

            _context.Students.Remove(student);
            _context.SaveChanges();

            return Ok("Student deleted successfully.");
        }
    } 
}