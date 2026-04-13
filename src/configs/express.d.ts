
import { User as AppUser } from './passport';

declare global {
  namespace Express {
    interface User extends AppUser  {}
  }
}

