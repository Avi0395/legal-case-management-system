using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LegalCaseManagement.Data;
using LegalCaseManagement.Models;

namespace LegalCaseManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LawyerController : ControllerBase
{
    private readonly AppDbContext _context;

    public LawyerController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetLawyers()
    {
        return Ok(await _context.Lawyers.ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetLawyer(int id)
    {
        var lawyer = await _context.Lawyers.FindAsync(id);

        if (lawyer == null)
            return NotFound();

        return Ok(lawyer);
    }

    [HttpPost]
    public async Task<IActionResult> CreateLawyer(Lawyer lawyer)
    {
        _context.Lawyers.Add(lawyer);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetLawyer), new { id = lawyer.Id }, lawyer);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateLawyer(int id, Lawyer updated)
    {
        var existing = await _context.Lawyers.FindAsync(id);

        if (existing == null)
            return NotFound();

        existing.Name = updated.Name;
        existing.Email = updated.Email;

        await _context.SaveChangesAsync();

        return Ok(existing);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteLawyer(int id)
    {
        var lawyer = await _context.Lawyers.FindAsync(id);

        if (lawyer == null)
            return NotFound();

        _context.Lawyers.Remove(lawyer);
        await _context.SaveChangesAsync();

        return Ok("Deleted successfully");
    }
}