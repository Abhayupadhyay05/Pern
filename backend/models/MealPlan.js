import db from '../config/db.js';

class MealPlan {
  /**
   * Add recipe to meal plan
   */
  static async create(userId, mealData) {
    const { recipe_id, planned_date, meal_date, meal_type } = mealData;
    const date = planned_date || meal_date;

    const result = await db.query(
      `INSERT INTO meal_plans (user_id, recipe_id, meal_date, meal_type)
       VALUES ($1, $2, $3::date, $4)
       ON CONFLICT (user_id, meal_date, meal_type)
       DO UPDATE SET recipe_id = $2
       RETURNING *`,
      [userId, recipe_id, date, meal_type]
    );

    return result.rows[0];
  }

  /**
   * Find meal plans within a date range
   */
  static async findByDateRange(userId, startDate, endDate) {
    const result = await db.query(
      `SELECT 
         mp.id, 
         mp.user_id, 
         mp.recipe_id, 
         mp.meal_date::text AS meal_date, 
         mp.meal_type, 
         mp.created_at, 
         mp.updated_at, 
         r.name AS recipe_name, 
         r.image_url, 
         r.prep_time, 
         r.cook_time
       FROM meal_plans mp
       JOIN recipes r ON mp.recipe_id = r.id
       WHERE mp.user_id = $1 
         AND mp.meal_date >= $2 
         AND mp.meal_date <= $3
       ORDER BY mp.meal_date ASC
       CASE mp.meal_type
       WHEN 'breakfast' THEN 1
       WHEN 'lunch' THEN 2
       WHEN 'dinner' THEN 3
       END`,
      [userId, startDate, endDate]
    );
    return result.rows;
  }
}
     