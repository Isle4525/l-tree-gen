import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createPreset } from '../api/presetsApi';
import { StatusBanner } from '../components/common/StatusBanner';
import { validateLSystem } from '../utils/lsystem';
import { DEFAULT_TREE } from '../domain/defaults';

const INITIAL_FORM = {
  name: '',
  biome: '',
  length: '6',
  angle: '25',
  iterations: '5',
};

const PRESET_AXIOM = DEFAULT_TREE.axiom;
const PRESET_RULES = DEFAULT_TREE.rules;
function validateForm(form) {
  const errors = {};
  const lSystemValidation = validateLSystem(PRESET_AXIOM, PRESET_RULES);

  if (!lSystemValidation.valid) {
    errors.lSystem = lSystemValidation.error;
  }

  if (!form.name.trim()) {
    errors.name = 'Enter a name for the preset.';
  }

  if (!form.biome.trim()) {
    errors.biome = 'Enter a biome.';
  }

  const length = Number(form.length);
  if (form.length === '') {
    errors.length = 'Enter a branch length.';
  } else if (
    !Number.isInteger(length) ||
    length < 2 ||
    length > 14
  ) {
    errors.length = 'Length must be a whole number from 2 to 14.';
  }

  const angle = Number(form.angle);
  if (form.angle === '') {
    errors.angle = 'Enter an angle.';
  } else if (!Number.isInteger(angle) || angle < 5 || angle > 90) {
    errors.angle = 'Angle must be a whole number from 5 to 90.';
  }

  const iterations = Number(form.iterations);
  if (form.iterations === '') {
    errors.iterations = 'Enter the number of iterations.';
  } else if (
    !Number.isInteger(iterations) ||
    iterations < 1 ||
    iterations > 6
  ) {
    errors.iterations = 'Iterations must be a whole number from 1 to 6.';
  }

  return errors;
}

const inputClassName =
  'w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus-visible:border-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100';

export function CreatePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [createdPreset, setCreatedPreset] = useState(null);
  const errors = validateForm(form);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    if (!createdPreset) return undefined;

    const destination = createdPreset.id != null
      ? `/tree/${encodeURIComponent(createdPreset.id)}`
      : '/presets';
    const timeoutId = window.setTimeout(() => navigate(destination), 1200);

    return () => window.clearTimeout(timeoutId);
  }, [createdPreset, navigate]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setTouched((currentTouched) => ({ ...currentTouched, [name]: true }));
    setServerError('');
  }

  function touchField(event) {
    setTouched((currentTouched) => ({
      ...currentTouched,
      [event.target.name]: true,
    }));
  }

  function fieldError(field) {
    return (hasSubmitted || touched[field]) && errors[field];
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);
    setServerError('');

    if (!isFormValid || isSubmitting || createdPreset) {
      return;
    }

    setIsSubmitting(true);

    const preset = {
      name: form.name.trim(),
      biome: form.biome.trim(),
      axiom: PRESET_AXIOM,
      rules: PRESET_RULES,
      length: Number(form.length),
      angle: Number(form.angle),
      iterations: Number(form.iterations),
      trunkColor: '#5c4033',
      leafColor: '#2d6a4f',
      seed: String(Math.floor(1000 + Math.random() * 9000)),
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    try {
      const result = await createPreset(preset);
      setCreatedPreset(result);
    } catch (requestError) {
      setServerError(requestError.message || 'Could not create the preset.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-2xl space-y-6" aria-labelledby="create-title">
      <header className="space-y-2 text-left">
        <Link
          to="/presets"
          className="text-sm font-semibold text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:text-emerald-400"
        >
          Back to catalog
        </Link>
        <h1 id="create-title" className="m-0 text-3xl font-bold tracking-tight sm:text-4xl">
          Create a preset
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Set the basic properties for your procedural tree.
        </p>
      </header>

      {serverError && <StatusBanner type="error" message={serverError} />}
      {createdPreset && (
        <StatusBanner
          type="success"
          message="Preset created successfully. Opening it in the editor..."
        />
      )}

      <form
        className="space-y-5 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-7"
        onSubmit={handleSubmit}
        noValidate
        aria-busy={isSubmitting}
      >
        <div className="space-y-1.5">
          <label className="block text-sm font-medium" htmlFor="preset-name">
            Preset name
          </label>
          <input
            className={inputClassName}
            id="preset-name"
            name="name"
            type="text"
            autoComplete="off"
            value={form.name}
            onChange={updateField}
            onBlur={touchField}
            aria-invalid={Boolean(fieldError('name'))}
            aria-describedby={fieldError('name') ? 'preset-name-error' : undefined}
            disabled={isSubmitting || Boolean(createdPreset)}
          />
          {fieldError('name') && (
            <p className="text-sm text-red-700 dark:text-red-300" id="preset-name-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium" htmlFor="preset-biome">
            Biome
          </label>
          <input
            className={inputClassName}
            id="preset-biome"
            name="biome"
            type="text"
            value={form.biome}
            onChange={updateField}
            onBlur={touchField}
            aria-invalid={Boolean(fieldError('biome'))}
            aria-describedby={fieldError('biome') ? 'preset-biome-error' : undefined}
            disabled={isSubmitting || Boolean(createdPreset)}
          />
          {fieldError('biome') && (
            <p className="text-sm text-red-700 dark:text-red-300" id="preset-biome-error" role="alert">
              {errors.biome}
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium" htmlFor="preset-length">
              Length / strength
            </label>
            <input
              className={inputClassName}
              id="preset-length"
              name="length"
              type="number"
              min="2"
              max="14"
              step="1"
              value={form.length}
              onChange={updateField}
              onBlur={touchField}
              aria-invalid={Boolean(fieldError('length'))}
              aria-describedby={fieldError('length') ? 'preset-length-error' : undefined}
              disabled={isSubmitting || Boolean(createdPreset)}
            />
            {fieldError('length') && (
              <p className="text-sm text-red-700 dark:text-red-300" id="preset-length-error" role="alert">
                {errors.length}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium" htmlFor="preset-angle">
              Angle (degrees)
            </label>
            <input
              className={inputClassName}
              id="preset-angle"
              name="angle"
              type="number"
              min="5"
              max="90"
              step="1"
              value={form.angle}
              onChange={updateField}
              onBlur={touchField}
              aria-invalid={Boolean(fieldError('angle'))}
              aria-describedby={fieldError('angle') ? 'preset-angle-error' : undefined}
              disabled={isSubmitting || Boolean(createdPreset)}
            />
            {fieldError('angle') && (
              <p className="text-sm text-red-700 dark:text-red-300" id="preset-angle-error" role="alert">
                {errors.angle}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium" htmlFor="preset-iterations">
              Iterations
            </label>
            <input
              className={inputClassName}
              id="preset-iterations"
              name="iterations"
              type="number"
              min="1"
              max="6"
              step="1"
              value={form.iterations}
              onChange={updateField}
              onBlur={touchField}
              aria-invalid={Boolean(fieldError('iterations'))}
              aria-describedby={fieldError('iterations') ? 'preset-iterations-error' : undefined}
              disabled={isSubmitting || Boolean(createdPreset)}
            />
            {fieldError('iterations') && (
              <p className="text-sm text-red-700 dark:text-red-300" id="preset-iterations-error" role="alert">
                {errors.iterations}
              </p>
            )}
          </div>
        </div>

        <button
          className="w-full rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-emerald-700"
          type="submit"
          disabled={!isFormValid || isSubmitting || Boolean(createdPreset)}
        >
          {isSubmitting ? 'Creating preset...' : 'Create preset'}
        </button>
      </form>
    </section>
  );
}
