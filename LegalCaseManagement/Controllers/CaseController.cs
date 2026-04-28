using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LegalCaseManagement.Data;
using LegalCaseManagement.Models;

namespace LegalCaseManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CaseController : ControllerBase
{
    private readonly AppDbContext _context;

    public CaseController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetCases()
    {
        var cases = await _context.Cases
            .Include(c => c.Client)
            .Include(c => c.CaseAssignments)
                .ThenInclude(a => a.Lawyer)   // 🔥 CRITICAL
            .AsNoTracking()                  // 🔥 ADD THIS
            .ToListAsync();

        return Ok(cases);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetCase(int id)
    {
        var caseItem = await _context.Cases
            .Include(c => c.Client)
            .Include(c => c.CaseAssignments)
    .ThenInclude(a => a.Lawyer)
            .FirstOrDefaultAsync(c => c.Id == id);

        if (caseItem == null)
            return NotFound();

        return Ok(caseItem);
    }

    [HttpPost]
    public async Task<IActionResult> CreateCase(Case caseObj)
    {
        caseObj.CreatedOn = DateTime.Now;

        _context.Cases.Add(caseObj);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetCase), new { id = caseObj.Id }, caseObj);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateCase(int id, Case updatedCase)
    {
        var existing = await _context.Cases.FindAsync(id);

        if (existing == null)
            return NotFound();

        existing.Title = updatedCase.Title;
        existing.Description = updatedCase.Description;
        existing.Status = updatedCase.Status;
        existing.ModifiedOn = DateTime.Now;

        await _context.SaveChangesAsync();

        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteCase(int id)
    {
        var caseItem = await _context.Cases.FindAsync(id);

        if (caseItem == null)
            return NotFound();

        _context.Cases.Remove(caseItem);
        await _context.SaveChangesAsync();

        return Ok("Deleted successfully");
    }

    [HttpGet("filter")]
    public async Task<IActionResult> FilterByStatus(string status)
    {
        var cases = await _context.Cases
            .Where(c => c.Status == status)
            .ToListAsync();

        return Ok(cases);
    }
}