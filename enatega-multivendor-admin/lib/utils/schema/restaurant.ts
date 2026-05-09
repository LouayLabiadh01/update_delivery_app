import * as Yup from 'yup';
import { IDropdownSelectItem } from '../interfaces';

const isValidImageValue = (value?: string | null): boolean => {
  if (!value) return false;
  const normalizedValue = value.trim();
  if (!normalizedValue) return false;

  if (normalizedValue.startsWith('data:image/')) return true;

  try {
    const parsedUrl = new URL(normalizedValue);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch (_error) {
    return false;
  }
};

export const RestaurantSchema = Yup.object().shape({
  name: Yup.string()
    .max(35)
    .trim()
    .matches(/\S/, 'Name cannot be only spaces')
    .required('Required'),
  username: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string()
  .required('Required')
  .min(6, 'At least 6 characters')
  .matches(/[a-z]/, 'At least one lowercase letter (a-z)')
  .matches(/[A-Z]/, 'At least one uppercase letter (A-Z)')
  .matches(/[0-9]/, 'At least one number (0-9)')
  .matches(/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/, 'At least one special character'),
  confirmPassword: Yup.string()
    .nullable()
    .oneOf([Yup.ref('password'), null], 'Password must match')
    .required('Required'),
    address: Yup.string()
    .max(100, 'Maximum 100 characters allowed')
    .trim()
    .matches(/\S/, 'Address cannot be only spaces')
    .matches(/[a-zA-Z]/, 'Address must contain at least one letter.')
    .required('Required'),
  
  deliveryTime: Yup.number()
    .required('Required')
    .min(1, 'The value must be greater than or equal to 1'),
  minOrder: Yup.number()
    .required('Required')
    .min(1, 'The value must be greater than or equal to 1'),
  salesTax: Yup.number().required('Required'),
  shopType: Yup.mixed<IDropdownSelectItem>().required('Required'),
  cuisines: Yup.array()
    .of(Yup.mixed<IDropdownSelectItem>())
    .min(1, 'Cuisines field must have at least 1 items')
    .required('Required'),

  image: Yup.string()
    .required('Required')
    .test('is-valid-image-url', 'Invalid image URL', (value) =>
      isValidImageValue(value)
    ),
  logo: Yup.string()
    .required('Required')
    .test('is-valid-logo-url', 'Invalid logo URL', (value) =>
      isValidImageValue(value)
    ),
  phoneNumber: Yup.string().required('Required').min(5,"Minimum 5 Numbers are Required"),
});
