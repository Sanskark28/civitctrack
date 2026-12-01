import { Link } from 'react-router-dom';
import { Construction, Trash2, Lightbulb, Droplets, Waves, Building2, ChevronRight } from 'lucide-react';
import './Categories.css';

const CATEGORIES = [
  { slug: 'roads', icon: Construction, title: 'Roads and Potholes', text: 'Potholes, cracks, broken footpaths and road hazards.' },
  { slug: 'waste', icon: Trash2, title: 'Waste Management', text: 'Garbage overflow, missed pickups and illegal dumping.' },
  { slug: 'streetlights', icon: Lightbulb, title: 'Streetlights', text: 'Damaged, flickering or non-working street lighting.' },
  { slug: 'water', icon: Droplets, title: 'Water Supply', text: 'Pipe leakage, low pressure and contaminated water.' },
  { slug: 'drainage', icon: Waves, title: 'Drainage', text: 'Blocked drains, waterlogging and sewage overflow.' },
  { slug: 'infrastructure', icon: Building2, title: 'Public Infrastructure', text: 'Parks, bus stops, public toilets and community spaces.' },
];

function Categories() {
  return (
    <section id="categories" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Explore issues by category</h2>
          <p className="section-subtitle">
            Whatever is affecting your neighbourhood, there is a category for it.
          </p>
        </div>

        <ul className="cat-grid">
          {CATEGORIES.map(({ slug, icon: Icon, title, text }) => (
            <li key={slug}>
              <Link to={`/explore?category=${slug}`} className="cat-card">
                <span className="cat-icon">
                  <Icon size={26} />
                </span>
                <span className="cat-body">
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
                <ChevronRight size={20} className="cat-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Categories;
