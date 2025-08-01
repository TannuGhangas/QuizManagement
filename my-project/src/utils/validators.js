export const isEmailValid = (email) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  };
  
  export const isEmpty = (value) => {
    return !value || value.trim() === '';
  };
  