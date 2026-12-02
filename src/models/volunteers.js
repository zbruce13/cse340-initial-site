
import pool from "./database.js";

// Add a user as a volunteer for a project
export const addVolunteer = async (userId, projectId) => {
  const result = await pool.query(
    `INSERT INTO project_volunteers (user_id, project_id)
     VALUES ($1, $2)
     ON CONFLICT (user_id, project_id) DO NOTHING
     RETURNING *`,
    [userId, projectId]
  );

  return result.rows[0];
};

// Remove a user as a volunteer from a project
export const removeVolunteer = async (userId, projectId) => {
  const result = await pool.query(
    `DELETE FROM project_volunteers
     WHERE user_id = $1 AND project_id = $2
     RETURNING *`,
    [userId, projectId]
  );

  return result.rows[0];
};

// Get all projects a user has volunteered for
export const getVolunteerProjects = async (userId) => {
  const result = await pool.query(
    `SELECT
       p.project_id,
       p.project_name,
       p.description,
       p.location,
       p.project_date,
       o.organization_name,
       pv.signup_date
     FROM project_volunteers pv
     JOIN projects p
       ON pv.project_id = p.project_id
     LEFT JOIN organizations o
       ON p.organization_id = o.organization_id
     WHERE pv.user_id = $1
     ORDER BY p.project_date ASC`,
    [userId]
  );

  return result.rows;
};

// Check whether a user has volunteered for a project
export const isVolunteer = async (userId, projectId) => {
  const result = await pool.query(
    `SELECT 1
     FROM project_volunteers
     WHERE user_id = $1 AND project_id = $2`,
    [userId, projectId]
  );

  return result.rowCount > 0;
};
