import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const FontSizeContext = createContext(null);

const STORAGE_KEY = "mainrh_fonte_grande";

export function FontSizeProvider({ children }) {
  const [fonteGrande, setFonteGrande] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle(
      "fonte-grande",
      fonteGrande
    );

    try {
      localStorage.setItem(STORAGE_KEY, String(fonteGrande));
    } catch {
      // A aplicação continua funcionando sem armazenamento.
    }

    return () => {
      document.documentElement.classList.remove("fonte-grande");
    };
  }, [fonteGrande]);

  const alternarFonteGrande = () => {
    setFonteGrande((valorAnterior) => !valorAnterior);
  };

  return (
    <FontSizeContext.Provider
      value={{ fonteGrande, alternarFonteGrande }}
    >
      {children}
    </FontSizeContext.Provider>
  );
}

export function useFontSize() {
  const context = useContext(FontSizeContext);

  if (!context) {
    throw new Error(
      "useFontSize deve ser utilizado dentro de FontSizeProvider"
    );
  }

  return context;
}