'use client';

// Core
import { Form, Formik } from 'formik';
import { useContext, useState } from 'react';

// Interface and Types
import {
  IRestaurantsRestaurantLocationComponentProps,
  IVendorForm,
} from '@/lib/utils/interfaces';

// Icons
import CustomGoogleMapsLocationBounds from '@/lib/ui/useable-components/google-maps/location-bounds-restaurants';
import { GoogleMapsContext } from '@/lib/context/global/google-maps.context';
import CustomButton from '@/lib/ui/useable-components/button';
import { useConfiguration } from '@/lib/hooks/useConfiguration';
import { useTranslations } from 'next-intl';

const initialValues: IVendorForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function RestaurantLocation({
  stepperProps,
}: IRestaurantsRestaurantLocationComponentProps) {
  const t = useTranslations();
  const { onStepChange } = stepperProps ?? {
    onStepChange: () => {},
  };

  // Contexts
  const { isLoaded } = useContext(GoogleMapsContext);
  const { GOOGLE_MAPS_KEY } = useConfiguration();

  // States
  const [formInitialValues] = useState<IVendorForm>({
    ...initialValues,
  });

  return (
    <div className="flex h-full w-full items-center justify-start dark:text-white dark:bg-dark-950" >
      <div className="h-full w-full">
        <div className="flex flex-col gap-2">
          <div>
            <Formik
              initialValues={formInitialValues}
              validationSchema={null}
              enableReinitialize={true}
              onSubmit={() => {}}
              validateOnChange={false}
            >
              {({ handleSubmit }) => {
                return (
                  <Form onSubmit={handleSubmit}>
                    <div className="mb-2 space-y-3">
                      {isLoaded ? (
                        <CustomGoogleMapsLocationBounds
                          onStepChange={onStepChange}
                        />
                      ) : (
                        <div className="rounded-md border border-gray-300 dark:border-dark-600 p-4">
                          <p className="text-sm text-gray-700 dark:text-gray-200">
                            {GOOGLE_MAPS_KEY
                              ? t(
                                  'Google Maps is still loading. Please wait a moment and try again.'
                                )
                              : t(
                                  'Google Maps API key is missing, so the Location map cannot be displayed.'
                                )}
                          </p>
                          <div className="mt-3 flex justify-end">
                            <CustomButton
                              className="h-10 w-fit border-gray-300 border dark:border-dark-600 bg-black px-6 text-white"
                              label={t('Skip')}
                              type="button"
                              onClick={() => onStepChange(2)}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </Form>
                );
              }}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
