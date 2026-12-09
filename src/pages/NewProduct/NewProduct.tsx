import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Form, useActionData, useNavigation } from 'react-router';
import type { createProductAction } from '../../loaders';
import type { NewProductErrors } from '../../types';

const inputClass =
  'focus-visible:outline-brand-700 mt-1 w-full rounded-lg border-2 border-stone-300 bg-white px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-red-700';

export const NewProduct = () => {
  const actionData = useActionData<typeof createProductAction>();
  const errors: NewProductErrors = actionData?.errors ?? {};
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  const formRef = useRef<HTMLFormElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  // After a failed submit, focus goes to the first field with an error so
  // the user lands where they have to act and hears its label and message.
  useEffect(() => {
    if (!actionData?.errors) return;
    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [actionData]);

  // Object URLs keep the file in memory until they are revoked.
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  /** aria-invalid and aria-describedby for a field, only when it has an error. */
  const fieldProps = (name: keyof NewProductErrors) => ({
    'aria-invalid': name in errors,
    'aria-describedby': name in errors ? `${name}-error` : undefined,
  });

  return (
    <>
      <h2 className="text-center text-4xl font-black text-stone-900">
        Nuevo producto
      </h2>

      <Form
        ref={formRef}
        method="post"
        encType="multipart/form-data"
        noValidate
        className="mx-auto mt-10 flex max-w-xl flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
      >
        <div>
          <label htmlFor="name" className="font-bold text-stone-700">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className={inputClass}
            {...fieldProps('name')}
          />
          {errors.name && (
            <p id="name-error" className="mt-1 text-sm text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="price" className="font-bold text-stone-700">
            Precio (euros)
          </label>
          <input
            id="price"
            name="price"
            type="number"
            min={0.01}
            step={0.01}
            required
            className={inputClass}
            {...fieldProps('price')}
          />
          {errors.price && (
            <p id="price-error" className="mt-1 text-sm text-red-700">
              {errors.price}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="image" className="font-bold text-stone-700">
            Imagen
          </label>
          <input
            id="image"
            name="image"
            type="file"
            accept="image/*"
            required
            className={inputClass}
            onChange={handleImageChange}
            {...fieldProps('image')}
          />
          {errors.image && (
            <p id="image-error" className="mt-1 text-sm text-red-700">
              {errors.image}
            </p>
          )}
          {preview && (
            <img
              src={preview}
              alt="Vista previa de la imagen elegida"
              className="mx-auto mt-4 max-h-64 rounded-lg object-contain"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-brand-700 hover:bg-brand-800 focus-visible:outline-brand-700 cursor-pointer rounded-xl px-4 py-3 font-bold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? 'Guardando…' : 'Guardar producto'}
        </button>

        {/* Announced by screen readers when the upload starts. */}
        <p role="status" className="sr-only">
          {isSubmitting ? 'Guardando el producto…' : ''}
        </p>
      </Form>
    </>
  );
};
