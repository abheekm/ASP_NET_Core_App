var builder = WebApplication.CreateBuilder(args);

builder.Services.AddRazorPages();

var app = builder.Build();

// Intentional security issues for SonarQube testing
string password = "Admin@123456";
string connectionString = "Server=localhost;Database=TestDB;User Id=admin;Password=Admin@123456;";

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthorization();

app.MapRazorPages();

// Intentional weak cryptographic practice
using var md5 = System.Security.Cryptography.MD5.Create();
byte[] hash = md5.ComputeHash(
    System.Text.Encoding.UTF8.GetBytes(password)
);

Console.WriteLine(password);
Console.WriteLine(connectionString);
Console.WriteLine(Convert.ToBase64String(hash));

app.Run();
