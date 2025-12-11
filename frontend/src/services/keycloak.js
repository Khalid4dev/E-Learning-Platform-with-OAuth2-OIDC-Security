import Keycloak from 'keycloak-js';

/**
 * Keycloak Configuration
 * 
 * This initializes the Keycloak client for OAuth2/OIDC authentication
 * 
 * Configuration:
 * - url: Keycloak server URL
 * - realm: The realm name created in Keycloak
 * - clientId: The client ID created in Keycloak
 */
const keycloakConfig = {
  url: 'http://localhost:8080',
  realm: 'elearning-realm',
  clientId: 'react-client'
};

// Create Keycloak instance
const keycloak = new Keycloak(keycloakConfig);

/**
 * Initialize Keycloak
 * 
 * Options:
 * - onLoad: 'login-required' - Forces authentication on app load
 * - checkLoginIframe: true - Checks login status via iframe
 * - pkceMethod: 'S256' - Uses PKCE for enhanced security
 * - enableLogging: true - Enables debug logging (useful for development)
 */
export const initKeycloak = async () => {
  try {
    const authenticated = await keycloak.init({
      onLoad: 'login-required',
      checkLoginIframe: true,
      pkceMethod: 'S256',
      enableLogging: true
    });

    console.log('🔐 Keycloak initialized. Authenticated:', authenticated);
    
    if (authenticated) {
      console.log('✅ User authenticated');
      console.log('📧 Username:', keycloak.tokenParsed?.preferred_username);
      console.log('🎭 Roles:', keycloak.realmAccess?.roles);
      
      // Setup token refresh
      setupTokenRefresh();
    }

    return authenticated;
  } catch (error) {
    console.error('❌ Keycloak initialization failed:', error);
    throw error;
  }
};

/**
 * Setup automatic token refresh
 * Refreshes token 70 seconds before expiration
 */
const setupTokenRefresh = () => {
  keycloak.onTokenExpired = () => {
    console.log('🔄 Token expired, refreshing...');
    keycloak.updateToken(70)
      .then((refreshed) => {
        if (refreshed) {
          console.log('✅ Token refreshed successfully');
        } else {
          console.log('ℹ️ Token is still valid');
        }
      })
      .catch(() => {
        console.error('❌ Token refresh failed. Redirecting to login...');
        keycloak.login();
      });
  };
};

/**
 * Get access token for API calls
 */
export const getToken = () => {
  return keycloak.token;
};

/**
 * Get user information from token
 */
export const getUserInfo = () => {
  if (!keycloak.tokenParsed) {
    return null;
  }

  return {
    username: keycloak.tokenParsed.preferred_username,
    email: keycloak.tokenParsed.email,
    firstName: keycloak.tokenParsed.given_name,
    lastName: keycloak.tokenParsed.family_name,
    fullName: keycloak.tokenParsed.name,
    roles: keycloak.realmAccess?.roles || []
  };
};

/**
 * Check if user has specific role
 */
export const hasRole = (role) => {
  return keycloak.hasRealmRole(role);
};

/**
 * Check if user is ADMIN
 */
export const isAdmin = () => {
  return hasRole('ADMIN');
};

/**
 * Check if user is STUDENT
 */
export const isStudent = () => {
  return hasRole('STUDENT');
};

/**
 * Logout user
 */
export const logout = () => {
  keycloak.logout({
    redirectUri: window.location.origin
  });
};

/**
 * Update token if about to expire
 */
export const updateToken = async () => {
  try {
    await keycloak.updateToken(70);
    return keycloak.token;
  } catch (error) {
    console.error('Failed to update token:', error);
    keycloak.login();
  }
};

export default keycloak;
