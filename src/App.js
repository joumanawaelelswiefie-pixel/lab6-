
import { Search, ShoppingCart, Globe, ArrowRight, Users , Star ,ChevronRight,ChevronLeft } from 'lucide-react';
import "./App.css";
import heroImage from './assets/background.jpg';
import aiImage from './assets/WhatsApp Image 2025-11-20 at 16.25.23_4d32b913.jpg';
import vw from "./assets/volkswagen.svg";
import samsung from "./assets/samsung-logo.svg";
import cisco from "./assets/cisco.svg";
import vimeo from "./assets/vimeo-svgrepo.svg";
import pg from "./assets/pandg-logo.jpg";
import hpe from "./assets/hpe-logo.jpg";
import citi from "./assets/citi-logo.svg";
import ericsson from "./assets/ericsson.svg";


function TopStrip() {
  return (
    <div className="top-strip">
      <span>
        New-learner offer | Courses from £E259.99. Click button to see savings.
        Ends in <strong>5h 56m 33s</strong>.
      </span>
      <button className="top-strip-btn">Click to redeem</button>
    </div>
  );
}
function NavBar() {
  return (
    <nav className="nav">
      <div className="nav__logo">
        <svg className="logo-img" viewBox="0 0 91 34" fill="none">
          <path d="M14.05 8.112L7.024 4.056 0 8.112v4.056l7.025 4.056 7.026-4.056z" fill="#A435F0" />
          <path d="M14.05 16.224v4.056l-7.025 4.056-7.026-4.056v-4.056l7.026 4.056z" fill="#A435F0" />
          <text x="20" y="24" fill="#1c1d1f" fontSize="18" fontWeight="700" fontFamily="system-ui, -apple-system, sans-serif">udemy</text>
        </svg>
      </div>

      <button className="nav__explore">Explore</button>

      <div className="nav__search">
        <Search className="search-icon" />
        <input className="search-input" placeholder="Search for anything" />
      </div>

      <div className="nav__links">
        <button className="nav__link">Plans & Pricing</button>
        <button className="nav__link">Udemy Business</button>
        <button className="nav__link">Teach on Udemy</button>
      </div>

      <div className="nav__actions">
        <button className="cart-btn">
          <ShoppingCart className="cart-icon" />
        </button>
        <button className="login-btn">Log in</button>
        <button className="signup-btn">Sign up</button>
        <button className="globe-btn">
          <Globe className="globe-icon" />
        </button>
      </div>
    </nav>
  );
}
function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__overlay">
        <div className="hero__card">
          <h2 className="hero__title">Jump into learning — for less</h2>
          <p className="hero__text">
            If you're new to Udemy, we've got good news: For a limited time, courses start at just
            £E259.99 for new learners!
          </p>
          <div className="hero__buttons">
            <button className="cta">Sign up now</button>
          </div>
        </div>
      </div>
    </section>
  );
}
function Card({ title, subtitle, image, students }) {
  return (
    <div className="card">
      <div className="card__image">
        <img src={image} alt={title} />
      </div>
      <div className="card__content">
        <div className="card__students">
          <Users className="students-icon" />
          <span>{students}</span>
        </div>
        <h4 className="card__title">{title}</h4>
        <ArrowRight className="card__arrow" />
      </div>
    </div>
  );
}
function CardGrid() {
  const items = [
    {
      title: "Generative AI",
      students: "1M+",
      image: require('./assets/generativeai.png')
    },
    {
      title: "IT Certifications",
      students: "14.4M+",
      image: require('./assets/Screenshot 2025-11-20 155543.png')
    },
    {
      title: "Data Science",
      students: "8M+",
      image: require('./assets/Screenshot 2025-11-20 155748.png')
    },
  ];

  return (
    <section className="card-section">
      <div className="card-section__header">
        <h2 className="card-section__title">Learn essential career and life skills</h2>
        <p className="card-section__subtitle">
          Udemy helps you build in-demand skills fast and advance your career in a changing job market.
        </p>
      </div>
      <div className="cards-row">
        {items.map((it, i) => (
          <Card key={i} {...it} />
        ))}
      </div>
    </section>
  );
}
function CareerAI () {
    return (
    <section className="career">
      <div className="career-left">
        <h1>Reimagine your career in the AI era</h1>
        <p>
          Future-proof your skills with Personal Plan. Get access to a variety
          of fresh content from real-world experts.
        </p>
        <ul>
          <li>💜 Learn AI and more</li>
          <li>🟢 Prep for a certification</li>
          <li>🟡 Practice with AI coaching</li>
          <li>💡 Advance your career</li>
        </ul>
        <button>Learn more</button>
        <p className="price">Starting at £204.00/month</p>
      </div>

      <div className="career-right">
        <img src={aiImage} alt="AI illustration" />
      </div>
    </section>
  );
};

function SkillsTransform() {
  const tabs = [
    "Artificial Intelligence (AI)",
    "Python",
    "Microsoft Excel",
    "AI Agents & Agentic AI",
    "Digital Marketing",
    "Amazon AWS"
  ];

  const courses = [
    {
      image: require('./assets/AI.png'),
      discount: "30% off Courses",
      title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
      instructor: "365 Careers",
      badge: "Bestseller",
      rating: 4.6,
      reviews: "10,807 ratings",
      price: "E£349.99"
    },
    {
      image: require('./assets/second.png'),
      discount: "30% off Courses",
      title: "Intro to AI Agents and Agentic AI",
      instructor: "365 Careers",
      badge: "Bestseller",
      rating: 4.4,
      reviews: "595 ratings",
      price: "E£349.99"
    },
    {
      image: require('./assets/third.png'),
      discount: "",
      title: "Artificial Intelligence (AI) Foundations for Developers",
      instructor: "Rahul Rajat Singh",
      badge: "Highest Rated",
      rating: 5.0,
      reviews: "21 ratings",
      price: "E£349.99"
    },
    {
      image: require('./assets/forth.png'),
      discount: "",
      title: "The Complete Guide To AI Powered Salesforce Development",
      instructor: "Matt Gerry",
      badge: "Hot & New",
      rating: 4.8,
      reviews: "76 ratings",
      price: "E£349.99"
    }
  ];

  return (
    <section className="skills-transform">
      <div className="skills-transform__header">
        <h2 className="skills-transform__title">Skills to transform your career and life</h2>
        <p className="skills-transform__subtitle">
          From critical skills to technical topics, Udemy supports your professional development.
        </p>
      </div>

      <div className="skills-transform__tabs">
        {tabs.map((tab, index) => (
          <button 
            key={index} 
            className={`tab-btn ${index === 0 ? 'active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="skills-transform__courses">
        <button className="nav-arrow nav-arrow--left">
          <ChevronLeft />
        </button>
        
        <div className="courses-grid">
          {courses.map((course, index) => (
            <div key={index} className="course-card">
              <div className="course-card__image">
                <img src={course.image} alt={course.title} />
                {course.discount && (
                  <span className="course-card__discount">{course.discount}</span>
                )}
              </div>
              <div className="course-card__content">
                <h3 className="course-card__title">{course.title}</h3>
                <p className="course-card__instructor">{course.instructor}</p>
                <div className="course-card__rating">
                  <span className={`badge badge--${course.badge.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}>
                    {course.badge}
                  </span>
                  <span className="rating-number">{course.rating}</span>
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`star ${i < Math.floor(course.rating) ? 'filled' : ''}`}
                        fill={i < Math.floor(course.rating) ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="reviews">({course.reviews})</span>
                </div>
                <p className="course-card__price">{course.price}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="nav-arrow nav-arrow--right">
          <ChevronRight />
        </button>
      </div>

      <a href="#">
        Show all Artificial Intelligence (AI) courses <ChevronRight className="link-arrow" />
      </a>
    </section>
  );
}

function Companies() {
    const logos = [vw, samsung, cisco, vimeo, pg, hpe, citi, ericsson];

    return (
    <section className="companies">
      <p className="companiesText">
        Trusted by over 17,000 companies and millions of learners around the world
      </p>

      <div className="companiesLogos">
        {logos.map((src, idx) => (
          <img key={idx} src={src} alt="company logo" className= "companyLogo" />
        ))}
      </div>
    </section>
  );
};



export default function App() {
  return (
    <>
      <TopStrip />
      <NavBar />
      <Hero />
      <CardGrid />
      <CareerAI/>
      <SkillsTransform/>
      <Companies/>
    </>
  );
}
