using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using AcademyManagementAPI.Data;
using AcademyManagementAPI.Models;
namespace AcademyManagementAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CoursesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CoursesController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public IActionResult GetAllCourses()
        {
            var courses = _context.Courses.ToList();
            return Ok(courses);
        }
        [HttpGet("{id}")]
        public IActionResult GetCourseById(int id)
        {
            var course = _context.Courses.Find(id);

            if (course == null)
                return NotFound("Course not found.");

            return Ok(course);
        }
        [HttpPost]
        public IActionResult AddCourse(Course course)
        {
            _context.Courses.Add(course);
            _context.SaveChanges();

            return Ok(course);
        }
        [HttpPut("{id}")]
        public IActionResult UpdateCourse(int id, Course updateCourse)
        {
            var course = _context.Courses.Find(id);

            if (course == null)
                return NotFound("Course not found.");

            _context.Entry(course).CurrentValues.SetValues(updateCourse);

            _context.SaveChanges();

            return Ok(course);
        }
        [HttpDelete("{id}")]
        public IActionResult DeleteCourse(int id)
        {
            var course = _context.Courses.Find(id);

            if (course == null)
                return NotFound("Course not found.");

            _context.Courses.Remove(course);
            _context.SaveChanges();

            return Ok("Course deleted successfully.");
        }
    }
}
