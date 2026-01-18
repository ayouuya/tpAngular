using ExamManager.API.Data;
using ExamManager.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExamManager.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExamsController : ControllerBase
    {
        private readonly ExamManagerDbContext _context;

        public ExamsController(ExamManagerDbContext context)
        {
            _context = context;
        }

        // GET: api/Exams
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetExams()
        {
            var exams = await _context.Exams
                .Include(e => e.Room)
                .Include(e => e.ExamInvigilators)
                    .ThenInclude(ei => ei.Invigilator)
                .Select(e => new
                {
                    e.Id,
                    e.Module,
                    e.Date,
                    e.StartTime,
                    e.EndTime,
                    e.RoomId,
                    e.StudentCount,
                    e.Description,
                    InvigilatorIds = e.ExamInvigilators.Select(ei => ei.InvigilatorId).ToList()
                })
                .ToListAsync();

            return Ok(exams);
        }

        // GET: api/Exams/5
        [HttpGet("{id}")]
        public async Task<ActionResult<object>> GetExam(string id)
        {
            var exam = await _context.Exams
                .Include(e => e.Room)
                .Include(e => e.ExamInvigilators)
                    .ThenInclude(ei => ei.Invigilator)
                .Where(e => e.Id == id)
                .Select(e => new
                {
                    e.Id,
                    e.Module,
                    e.Date,
                    e.StartTime,
                    e.EndTime,
                    e.RoomId,
                    e.StudentCount,
                    e.Description,
                    InvigilatorIds = e.ExamInvigilators.Select(ei => ei.InvigilatorId).ToList()
                })
                .FirstOrDefaultAsync();

            if (exam == null)
            {
                return NotFound();
            }

            return Ok(exam);
        }

        // POST: api/Exams
        [HttpPost]
        public async Task<ActionResult<Exam>> CreateExam([FromBody] ExamCreateDto examDto)
        {
            var exam = new Exam
            {
                Module = examDto.Module,
                Date = examDto.Date,
                StartTime = examDto.StartTime,
                EndTime = examDto.EndTime,
                RoomId = examDto.RoomId,
                StudentCount = examDto.StudentCount,
                Description = examDto.Description
            };

            _context.Exams.Add(exam);

            // Add invigilators
            if (examDto.InvigilatorIds != null && examDto.InvigilatorIds.Any())
            {
                foreach (var invigilatorId in examDto.InvigilatorIds)
                {
                    _context.ExamInvigilators.Add(new ExamInvigilator
                    {
                        ExamId = exam.Id,
                        InvigilatorId = invigilatorId
                    });
                }
            }

            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetExam), new { id = exam.Id }, exam);
        }

        // PUT: api/Exams/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateExam(string id, [FromBody] ExamUpdateDto examDto)
        {
            var exam = await _context.Exams
                .Include(e => e.ExamInvigilators)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (exam == null)
            {
                return NotFound();
            }

            exam.Module = examDto.Module;
            exam.Date = examDto.Date;
            exam.StartTime = examDto.StartTime;
            exam.EndTime = examDto.EndTime;
            exam.RoomId = examDto.RoomId;
            exam.StudentCount = examDto.StudentCount;
            exam.Description = examDto.Description;

            // Update invigilators
            if (examDto.InvigilatorIds != null)
            {
                // Remove existing
                _context.ExamInvigilators.RemoveRange(exam.ExamInvigilators);

                // Add new
                foreach (var invigilatorId in examDto.InvigilatorIds)
                {
                    _context.ExamInvigilators.Add(new ExamInvigilator
                    {
                        ExamId = exam.Id,
                        InvigilatorId = invigilatorId
                    });
                }
            }

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Exams/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteExam(string id)
        {
            var exam = await _context.Exams.FindAsync(id);
            if (exam == null)
            {
                return NotFound();
            }

            _context.Exams.Remove(exam);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    // DTOs
    public class ExamCreateDto
    {
        public string Module { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public string StartTime { get; set; } = string.Empty;
        public string EndTime { get; set; } = string.Empty;
        public string RoomId { get; set; } = string.Empty;
        public int StudentCount { get; set; }
        public string? Description { get; set; }
        public List<string>? InvigilatorIds { get; set; }
    }

    public class ExamUpdateDto
    {
        public string Module { get; set; } = string.Empty;
        public DateTime Date { get; set; }
        public string StartTime { get; set; } = string.Empty;
        public string EndTime { get; set; } = string.Empty;
        public string RoomId { get; set; } = string.Empty;
        public int StudentCount { get; set; }
        public string? Description { get; set; }
        public List<string>? InvigilatorIds { get; set; }
    }
}
