# Code

## Exercice 1 — Hook personnalisé useFetch<T>

Implémentez un hook useFetch<T> en TypeScript qui :

- Accepte une URL et des options de fetch optionnelles
- Expose : data, loading, error
- Annule la requête si le composant est démonté (AbortController)
- Gère le refetch via une fonction exposée
- Est correctement typé en TypeScript générique

```ts
// Attendu :
const { data, loading, error, refetch } = useFetch<User[]>("/api/users");
```

### Implémentation

```ts
import { useCallback, useEffect, useRef, useState } from "react";

const useFetch = <T>(url: string, options?: RequestInit) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchData = useCallback(async () => {
    const controller = new AbortController();

    abortControllerRef.current?.abort();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }

      const result = (await response.json()) as T;
      setData(result);
    } catch (err: unknown) {
      if ((err as any)?.name === "AbortError") {
        return;
      }

      if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error("An unexpected error occurred"));
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [url, options]);

  useEffect(() => {
    fetchData();

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};
```

---

## Exercice 2 — FlatList performante

La FlatList ci-dessous affiche 10 000 produits et est lente au scroll. 1. Identifiez au moins 5 problèmes. 2. Réécrivez le composant corrigé.

```ts
export const ProductList = ({ products }) => {
  const [filter, setFilter] = useState('');

  return (
    <FlatList
      data={products.filter(p => p.name.includes(filter))}
      renderItem={({ item }) => (
        <View style={{ flexDirection: 'row', padding: 10 }}>
          <Image source={{ uri: item.imageUrl }} style={{ width: 80, height: 80 }} />
          <View>
            <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.name}</Text>
            <Text>{item.price} €</Text>
          </View>
        </View>
      )}
      onEndReached={() => console.log('end')}
    />
  );
};
```

### Identifiez au moins 5 problèmes

- Limiter la pagination a quelques elément pour eviter de charger les 10 000 produits d'un coup
- Ajouter keyExtractor pour éviter les problèmes de performance liés à l'identification des éléments
- Ajouter un useMemo pour éviter de recalculer les data à chaque rendu
- Ajouter un useCallback pour éviter de recréer le render à chaque rendu
- Ajouter des propriétés pour optimiser le rendu (initialNumToRender, maxToRenderPerBatch)

### Réécrivez le composant corrigé

```ts
import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, View, Image, Text } from 'react-native';

type Product = {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
};

type ProductListProps = {
  products : Product[]
}

const ProductList: React.FC<ProductListProps> = ({ products }) => {
  const [filter, setFilter] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter(p => p.name.includes(filter));
  }, [products, filter]);

  const renderItem = useCallback(({ item }) => (
    <View style={{ flexDirection: 'row', padding: 10 }}>
      <Image source={{ uri: item.imageUrl }} style={{ width: 80, height: 80 }} />
      <View>
        <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.name}</Text>
        <Text>{item.price} €</Text>
      </View>
    </View>
  ), []);

  return (
    <FlatList
      data={filteredProducts}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
      onEndReached={() => console.log('end')}
      initialNumToRender={20}
      maxToRenderPerBatch={20}
      windowSize={5}
    />
  );
};
```

---

## Exercice 3 — Store Redux (panier e-commerce)

Créez un store Redux Cart avec :

- Ajout / suppression / mise à jour de quantité d'un article
- Calcul du total (selector mémoïsé)
- Persistance avec middleware adapte (persist)
- Typage TypeScript complet

### Implémentation

```ts
import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import {
  persistStore,
  persistReducer,
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import AsyncStorage from "@react-native-async-storage/async-storage";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

type Actions = {
  addItem: CartItem;
  removeItem: string;
  updateQuantity: { id: string; quantity: number };
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Actions["addItem"]>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },

    removeItem: (state, action: PayloadAction<Actions["removeItem"]>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    updateQuantity: (
      state,
      action: PayloadAction<Actions["updateQuantity"]>,
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;

export const selectCartTotal = createSelector(
  (state: { cart: CartState }) => state.cart.items,
  (items) =>
    items.reduce((total, item) => total + item.price * item.quantity, 0),
);

const persistConfig = {
  key: "cart",
  storage: AsyncStorage,
  whitelist: ["items"],
};

const persistedCartReducer = persistReducer<CartState>(
  persistConfig,
  cartSlice.reducer,
);

export const store = configureStore({
  reducer: {
    cart: persistedCartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
```

---

## Exercice 4 — Tests unitaires LoginForm

Écrivez les tests complets (Jest + RTL) pour le composant ci-dessous. Couvrez : champs vides, soumission réussie, erreur API, état loading.

```ts
interface LoginFormProps {
  onSubmit: (email: string, password: string) => Promise<void>;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSubmit }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setError('Champs obligatoires');
      return;
    }

    setLoading(true);

    try {
      await onSubmit(email, password);
    }
    catch (e) {
      setError('Identifiants incorrects');
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <TextInput testID="email-input" value={email} onChangeText={setEmail} />

      <TextInput testID="password-input" value={password} onChangeText={setPassword} secureTextEntry />

      {error ? <Text testID="error-msg">{error}</Text> : null}

      {loading ? <ActivityIndicator testID="loader" /> : null}

      <Button testID="submit-btn" title="Connexion" onPress={handleSubmit} />
    </View>
  );
};
```

### Implémentation

```ts
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { LoginForm } from "./LoginForm";

describe("LoginForm", () => {
  const mockOnSubmit = jest.fn();
  const mockEmail = "test@example.com";
  const mockPassword = "password";

  beforeEach(() => {
    mockOnSubmit.mockReset();
  });

  it("email-input has empty value - password-input has empty value - Press submit-btn - Call handleSubmit - !email && !password - error === 'Champs obligatoires' - Show error-msg with correct text", () => {
    const { getByTestId } = render(<LoginForm onSubmit={mockOnSubmit} />);

    fireEvent.press(getByTestId("submit-btn"));

    expect(getByTestId("error-msg").props.children).toBe("Champs obligatoires");
  });

  it("email-input has correct value - password-input has correct value - Press submit-btn - Call handleSubmit - !!email && !!password - loading === true - Call onSubmit one time - loading === false", async () => {
    const { getByTestId, queryByTestId } = render(
      <LoginForm onSubmit={mockOnSubmit} />,
    );

    fireEvent.changeText(getByTestId("email-input"), mockEmail);
    fireEvent.changeText(getByTestId("password-input"), mockPassword);
    fireEvent.press(getByTestId("submit-btn"));

    expect(getByTestId("loader")).toBeTruthy();
    expect(mockOnSubmit).toHaveBeenCalledWith(mockEmail, mockPassword);
    await waitFor(() => {
      expect(queryByTestId("loader")).toBeNull();
    });
  });

  it("email-input has correct value - password-input has correct value - Press submit-btn - Call handleSubmit - !!email && !!password - loading === true - Call onSubmit - onSubmit throws error - error === 'Identifiants incorrects' - Show error-msg with correct text", async () => {
    const { getByTestId, queryByTestId } = render(<LoginForm onSubmit={mockOnSubmit} />);

    mockOnSubmit.mockRejectedValueOnce(new Error("API error"));

    fireEvent.changeText(getByTestId("email-input"), mockEmail);
    fireEvent.changeText(getByTestId("password-input"), mockPassword);
    fireEvent.press(getByTestId("submit-btn"));

    expect(getByTestId("loader")).toBeTruthy();
    await waitFor(() => {
      expect(getByTestId("error-msg").props.children).toBe(
        "Identifiants incorrects",
      );
    });
    await waitFor(() => {
      expect(queryByTestId("loader")).toBeNull();
    });
  });

  it("email-input has correct value - password-input has correct value - Press submit-btn - Call handleSubmit - !!email && !!password - loading === true - Show ActivityIndicator", async () => {
    const { getByTestId, queryByTestId } = render(
      <LoginForm onSubmit={mockOnSubmit} />,
    );

    fireEvent.changeText(getByTestId("email-input"), mockEmail);
    fireEvent.changeText(getByTestId("password-input"), mockPassword);
    fireEvent.press(getByTestId("submit-btn"));

    expect(mockOnSubmit).toHaveBeenCalledWith(mockEmail, mockPassword);
    expect(getByTestId("loader")).toBeTruthy();
    await waitFor(() => {
      expect(queryByTestId("loader")).toBeNull();
    });
  });
});
```
