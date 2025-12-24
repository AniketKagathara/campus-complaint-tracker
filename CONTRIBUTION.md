# Contributing to CTC

Thank you for your interest in contributing to Campus Complaint Tracker!

## Getting Started

### Prerequisites
- Node.js 16+ (optional, for development)
- Git
- Supabase account

### Local Setup

1. **Clone repository**
```bash
git clone https://github.com/YOUR_USERNAME/ctc.git
cd ctc
```

2. **Create .env.local**
```bash
NEXT_PUBLIC_SUPABASE_URL=your-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key
```

3. **Start development server** (optional)
```bash
npx http-server public -p 3000
```

4. **Open browser**
```
http://localhost:3000
```

## How to Contribute

### Reporting Bugs
1. Go to Issues → New Issue
2. Use bug report template
3. Include:
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots
   - Environment details

### Suggesting Features
1. Go to Issues → New Issue
2. Use feature request template
3. Describe:
   - Use case
   - Expected behavior
   - Proposed solution

### Submitting Code

1. **Fork the repository**
```bash
Click "Fork" on GitHub
```

2. **Create feature branch**
```bash
git checkout -b feature/amazing-feature
```

3. **Commit changes**
```bash
git commit -m "Add amazing feature"
```

4. **Push to fork**
```bash
git push origin feature/amazing-feature
```

5. **Open Pull Request**
- Describe changes clearly
- Link related issues
- Request reviewers

## Code Style

### JavaScript
- Use 2-space indentation
- Use const/let (no var)
- Use descriptive variable names
- Add comments for complex logic

### CSS
- Use CSS variables for colors
- Use BEM naming convention
- Mobile-first approach
- Add comments for sections

### HTML
- Use semantic elements
- Add ARIA labels
- Ensure accessibility
- Valid HTML5

## Testing

Before submitting PR:

1. **Test all features**
   - Student flow
   - Admin flow
   - Owner flow

2. **Test responsiveness**
   - Desktop (1920px)
   - Tablet (768px)
   - Mobile (375px)

3. **Test different browsers**
   - Chrome
   - Firefox
   - Safari
   - Edge

4. **Test accessibility**
   - Keyboard navigation
   - Screen reader
   - Color contrast

## Documentation

Update documentation for:
- New features
- API changes
- Deployment procedures
- Configuration options

## Commit Messages

Follow conventional commits:

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Restructure code
test: Add tests
chore: Update dependencies
```

## Pull Request Process

1. **Update README.md** if needed
2. **Update CHANGELOG.md**
3. **Add tests** if applicable
4. **Ensure all tests pass**
5. **Request review** from maintainers
6. **Address feedback** promptly

## Review Process

- At least 1 maintainer review required
- All feedback must be addressed
- Automated checks must pass
- Ready to merge when approved

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Constructive feedback only
- Report violations to maintainers

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [MDN Web Docs](https://developer.mozilla.org)
- [W3C Accessibility](https://www.w3.org/WAI/)

## Questions?

- Open a discussion in GitHub Discussions
- Check existing issues for similar questions
- Email maintainers directly

Thank you for making CTC better!
