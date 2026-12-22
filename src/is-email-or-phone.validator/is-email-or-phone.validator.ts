import {
  registerDecorator,
  ValidationOptions,
  isEmail,
  isMobilePhone,
} from 'class-validator';

export function IsEmailOrPhone(
  validationOptions?: ValidationOptions,
) {
  return (object: object, propertyName: string) => {
    registerDecorator({
      name: 'isEmailOrPhone',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: unknown): boolean {
          if (typeof value !== 'string') return false;

          return (
            isEmail(value, {
              allow_display_name: false,
              require_tld: true,
              allow_ip_domain: false,
              allow_utf8_local_part: false,
            }) ||
            isMobilePhone(value, 'fa-IR')
          );
        },
      },
    });
  };
}