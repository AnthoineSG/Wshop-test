# Wshop test technique

# QCM

[ici](./QCM.md)

# Code

[ici](./CODE.md)

# Mini-Projet

## START

Le projet ne depend pas d'api, il est donc prêt à être lancé après le setup

```bash
# 1 - instaler les dépendances
pnpm i

# 2 - lancer le projet
pnpm start
# ou
pnpm android
# ou
pnpm ios
```

## Typescript

```bash
pnpm tsc
```

## Tests

```bash
pnpm test
```

## Choix techniques

Pas de variables d'environnement car pas de données sensibles

Pas de maps car je n'ai pas trouvé d'api gratuite pour les maps, j'ai donc opté pour une solution plus simple qui est d'ouvrir les coordonnées dans l'application de maps par défaut du téléphone

React native async storage a posé quelques problèmes, j'ai donc utilisé secure store qui a fonctionné du premier coup. L'utilisation est très similaire à async storage, il n'y a pas de différence dans le code ormis le nom de la lib

### Stack

- expo (app crée avec create-expo-app)
- react-navigation
- tanstack
- secure-store
- jest & react-native-testing-library
