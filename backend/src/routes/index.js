import { Router } from 'express';
import { createMeRouter } from './me.routes.js';
import { postsRouter } from './posts.routes.js';
import { draftsRouter } from './drafts.routes.js';
import { createDishesRouter } from './dishes.routes.js';
import { createRecipesRouter } from './recipes.routes.js';
import { createIngredientsRouter } from './ingredients.routes.js';
import { createSuggestionsRouter } from './suggestions.routes.js';
import { moderationRouter } from './moderation.routes.js';
import { createAllergyGroupsRouter } from './allergy-groups.routes.js';
import { createRestaurantsRouter } from './restaurants.routes.js';
import { createDishAttributesRouter } from './dish-attributes.routes.js';
import { uploadsRouter } from './uploads.routes.js';

export function createApiRouter({
  dishesClient, profileClient, ingredientsClient, suggestionsClient, allergyGroupsClient, restaurantsClient, dishAttributesClient
} = {}) {
  const apiRouter = Router();

  apiRouter.use('/me', createMeRouter(profileClient));
  apiRouter.use('/posts', postsRouter);
  apiRouter.use('/drafts', draftsRouter);
  apiRouter.use('/restaurants', createRestaurantsRouter(restaurantsClient));
  apiRouter.use('/uploads', uploadsRouter);
  apiRouter.use('/dishes', createDishesRouter(dishesClient));
  apiRouter.use('/recipes', createRecipesRouter(dishesClient));
  apiRouter.use('/ingredients', createIngredientsRouter(ingredientsClient));
  apiRouter.use('/suggestions', createSuggestionsRouter(suggestionsClient));
  apiRouter.use('/allergy-groups', createAllergyGroupsRouter(allergyGroupsClient));
  apiRouter.use('/dish-attributes', createDishAttributesRouter(dishAttributesClient));
  apiRouter.use(moderationRouter);

  return apiRouter;
}

export const apiRouter = createApiRouter();
