using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LegalCaseManagement.Data;
using LegalCaseManagement.Models;

namespace LegalCaseManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CaseAssignmentController : ControllerBase
{
    private readonly AppDbContext _context;

    public CaseAssignmentController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> AssignLawyer(CaseAssignment assignment)
    {
        var exists = await _context.CaseAssignments
            .AnyAsync(a => a.CaseId == assignment.CaseId && a.LawyerId == assignment.LawyerId);

        if (exists)
            return BadRequest("Lawyer already assigned to this case");

        assignment.AssignedDate = DateTime.Now;

        _context.CaseAssignments.Add(assignment);
        await _context.SaveChangesAsync();

        return Ok(assignment);
    }

    [HttpGet]
    public async Task<IActionResult> GetAssignments()
    {
        var data = await _context.CaseAssignments
            .Include(a => a.Case)
            .Include(a => a.Lawyer)
            .ToListAsync();

        return Ok(data);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveAssignment(int id)
    {
        var assignment = await _context.CaseAssignments.FindAsync(id);

        if (assignment == null)
            return NotFound();

        _context.CaseAssignments.Remove(assignment);
        await _context.SaveChangesAsync();

        return Ok("Removed successfully");
    }
}