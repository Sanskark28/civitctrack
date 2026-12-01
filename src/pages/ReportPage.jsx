import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImagePlus, LocateFixed, X, CircleAlert, CircleCheck } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES } from '../lib/issueCategories';
import './ReportPage.css';

const BUCKET = 'issue-photos';
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const EXTENSIONS = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

function ReportPage() {
  const { user } = useAuth();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedTitle, setSubmittedTitle] = useState('');

  const preview = useMemo(() => (photo ? URL.createObjectURL(photo) : ''), [photo]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const handlePhoto = (event) => {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!EXTENSIONS[file.type]) {
      setError('Please choose a JPG, PNG or WebP image.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setError('That photo is larger than 5 MB. Please choose a smaller one.');
      return;
    }
    setError('');
    setPhoto(file);
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Your browser does not support location. Type the address instead.');
      return;
    }
    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lng: Number(pos.coords.longitude.toFixed(6)),
        });
        setLocating(false);
      },
      () => {
        setLocationError('Could not get your location. Allow location access in your browser, or just type the address.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const resetForm = () => {
    setTitle('');
    setCategory('');
    setDescription('');
    setAddress('');
    setCoords(null);
    setPhoto(null);
    setError('');
    setSubmittedTitle('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!category) {
      setError('Please choose a category.');
      return;
    }

    setSubmitting(true);
    let photoPath = null;

    try {
      let photoUrl = null;
      if (photo) {
        photoPath = `${user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${EXTENSIONS[photo.type]}`;
        const { error: uploadError } = await supabase.storage
          .from(BUCKET)
          .upload(photoPath, photo, { contentType: photo.type });
        if (uploadError) throw uploadError;
        photoUrl = supabase.storage.from(BUCKET).getPublicUrl(photoPath).data.publicUrl;
      }

      const { error: insertError } = await supabase.from('issues').insert({
        title: title.trim(),
        description: description.trim(),
        category,
        address: address.trim(),
        latitude: coords?.lat ?? null,
        longitude: coords?.lng ?? null,
        photo_url: photoUrl,
      });

      if (insertError) {
        // Do not leave an orphaned photo behind if saving the issue failed.
        if (photoPath) await supabase.storage.from(BUCKET).remove([photoPath]);
        throw insertError;
      }

      const savedTitle = title.trim();
      resetForm();
      setSubmittedTitle(savedTitle);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedTitle) {
    return (
      <section className="report">
        <div className="report-card report-success">
          <span className="report-success-icon">
            <CircleCheck size={34} />
          </span>
          <h1>Issue reported</h1>
          <p>
            Thank you. “{submittedTitle}” has been submitted and is now visible
            on your dashboard.
          </p>
          <div className="report-success-actions">
            <Link to="/dashboard" className="btn btn-primary">View my reports</Link>
            <button type="button" className="btn btn-outline" onClick={resetForm}>
              Report another issue
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="report">
      <div className="report-card">
        <h1>Report an issue</h1>
        <p className="report-intro">
          Tell us what is wrong and where. The more detail you give, the faster it can be fixed.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <div className="auth-alert auth-alert-error" role="alert">
              <CircleAlert size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="title">Issue title</label>
            <input
              id="title"
              className="auth-input"
              placeholder="e.g. Large pothole near the bus stop"
              minLength={5}
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              className="auth-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="" disabled>Choose a category</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>{c.label}</option>
              ))}
            </select>
          </div>

          <div className="auth-field">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              className="auth-input report-textarea"
              placeholder="What is the problem, how long has it been there, and is it dangerous?"
              minLength={10}
              maxLength={2000}
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
            <span className="auth-hint">{description.length} / 2000</span>
          </div>

          <div className="auth-field">
            <label htmlFor="address">Location</label>
            <input
              id="address"
              className="auth-input"
              placeholder="Street, landmark or area"
              minLength={3}
              maxLength={300}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
            <div className="report-location">
              <button
                type="button"
                className="btn btn-outline"
                onClick={useMyLocation}
                disabled={locating}
              >
                <LocateFixed size={18} />
                {locating ? 'Finding you...' : 'Use my current location'}
              </button>
              {coords && (
                <span className="report-coords">
                  Pinned at {coords.lat}, {coords.lng}
                  <button
                    type="button"
                    onClick={() => setCoords(null)}
                    aria-label="Remove pinned location"
                  >
                    <X size={14} />
                  </button>
                </span>
              )}
            </div>
            {locationError && <span className="report-field-error">{locationError}</span>}
          </div>

          <div className="auth-field">
            <label htmlFor="photo">Photo (optional)</label>
            {photo ? (
              <div className="report-preview">
                <img src={preview} alt="Selected issue" />
                <button
                  type="button"
                  className="report-preview-remove"
                  onClick={() => setPhoto(null)}
                  aria-label="Remove photo"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <label htmlFor="photo" className="report-upload">
                <ImagePlus size={26} />
                <strong>Add a photo</strong>
                <span>JPG, PNG or WebP, up to 5 MB</span>
              </label>
            )}
            <input
              id="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="report-file"
              onChange={handlePhoto}
            />
          </div>

          <button
            type="submit"
            className="btn btn-accent btn-lg auth-submit"
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Submit report'}
          </button>
        </form>
      </div>
    </section>
  );
}

export default ReportPage;
