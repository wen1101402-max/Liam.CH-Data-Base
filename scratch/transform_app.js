import fs from 'fs';

let content = fs.readFileSync('C:/Users/wen11/Travel Consultant/travel-portfolio/src/App.jsx', 'utf-8');

// 1. Add imports for framer-motion and the new ScrollAnimatedPost component
if (!content.includes('framer-motion')) {
  content = content.replace("import './index.css';", "import './index.css';\nimport { motion, useScroll, useTransform } from 'framer-motion';\nimport ScrollAnimatedPost from './components/ScrollAnimatedPost';");
}

// 2. Add Framer motion to the Hero section
content = content.replace(
  '<section id="home" className="hero">',
  '<ScrollAnimatedHero id="home" className="hero">'
);
// We also need to change the closing tag of section id="home" to </ScrollAnimatedHero>
// It is followed by {/* Featured Long-form Post with Carousel */}
content = content.replace(
  '      </section>\n\n      {/* Featured Long-form Post',
  '      </ScrollAnimatedHero>\n\n      {/* Featured Long-form Post'
);


// 3. Replace all post-container div wrappers with ScrollAnimatedPost
content = content.replace(/<div className="post-container" style={{ marginTop: 'var\(--spacing-lg\)' }}>/g, '<ScrollAnimatedPost className="post-container" style={{ marginTop: \'var(--spacing-lg)\' }}>');

// We need to replace the corresponding closing </div>.
// A post ends with:
//           </div>
//         </div>
//
//         {/* Post:
// Or at the very end:
//           </div>
//         </div>
//
//
//       <section id="philosophy"
// We can use a regex to replace this.
content = content.replace(/          <\/div>\n        <\/div>\n\n        {\/\* Post:/g, '          </div>\n        </ScrollAnimatedPost>\n\n        {/* Post:');
content = content.replace(/          <\/div>\n        <\/div>\n\n\n      <section id="philosophy"/g, '          </div>\n        </ScrollAnimatedPost>\n\n\n      <section id="philosophy"');

fs.writeFileSync('C:/Users/wen11/Travel Consultant/travel-portfolio/src/App.jsx', content);
console.log('App.jsx transformed successfully!');
