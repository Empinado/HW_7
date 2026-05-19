import { ZodError } from 'zod';
import { ValidationError } from '../errors/index.js';

function formatZodError(error) {
  return error.issues.map((issue) => issue.message).join('; ');
}

export function validate(schemas) {
  return async function zodValidator(request) {
    for (const [target, schema] of Object.entries(schemas)) {
      if (!schema) {
        continue;
      }

      try {
        request[target] = schema.parse(request[target] ?? {});
      } catch (err) {
        if (err instanceof ZodError) {
          throw new ValidationError(formatZodError(err));
        }

        throw err;
      }
    }
  };
}
