// Context object lives in its own non-component file so the Provider and the
// useAuth hook can both import it without breaking React Fast Refresh.

import { createContext } from 'react';

export const AuthContext = createContext(null);
