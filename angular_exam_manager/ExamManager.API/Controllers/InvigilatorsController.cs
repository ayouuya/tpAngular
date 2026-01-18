using ExamManager.API.Data;
using ExamManager.API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ExamManager.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InvigilatorsController : ControllerBase
    {
        private readonly ExamManagerDbContext _context;

        public InvigilatorsController(ExamManagerDbContext context)
        {
            _context = context;
        }

        // GET: api/Invigilators
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Invigilator>>> GetInvigilators()
        {
            return await _context.Invigilators.ToListAsync();
        }

        // GET: api/Invigilators/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Invigilator>> GetInvigilator(string id)
        {
            var invigilator = await _context.Invigilators.FindAsync(id);

            if (invigilator == null)
            {
                return NotFound();
            }

            return invigilator;
        }

        // POST: api/Invigilators
        [HttpPost]
        public async Task<ActionResult<Invigilator>> CreateInvigilator(Invigilator invigilator)
        {
            _context.Invigilators.Add(invigilator);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetInvigilator), new { id = invigilator.Id }, invigilator);
        }

        // PUT: api/Invigilators/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateInvigilator(string id, Invigilator invigilator)
        {
            if (id != invigilator.Id)
            {
                return BadRequest();
            }

            _context.Entry(invigilator).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!InvigilatorExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // DELETE: api/Invigilators/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInvigilator(string id)
        {
            var invigilator = await _context.Invigilators.FindAsync(id);
            if (invigilator == null)
            {
                return NotFound();
            }

            _context.Invigilators.Remove(invigilator);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool InvigilatorExists(string id)
        {
            return _context.Invigilators.Any(e => e.Id == id);
        }
    }
}
