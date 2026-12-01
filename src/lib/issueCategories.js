export const CATEGORIES = [
  { slug: 'roads', label: 'Roads and Potholes' },
  { slug: 'waste', label: 'Waste Management' },
  { slug: 'streetlights', label: 'Streetlights' },
  { slug: 'water', label: 'Water Supply' },
  { slug: 'drainage', label: 'Drainage' },
  { slug: 'infrastructure', label: 'Public Infrastructure' },
];

export const STATUS_LABELS = {
  submitted: 'Submitted',
  under_review: 'Under review',
  in_progress: 'In progress',
  resolved: 'Resolved',
  rejected: 'Rejected',
};

export function categoryLabel(slug) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}

export function formatDate(value) {
  return new Date(value).toLocaleDateString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(value) {
  return new Date(value).toLocaleString(undefined, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
