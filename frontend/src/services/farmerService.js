/**
 * Farmer Service
 * All API calls related to farmer operations
 */

import apiClient from './api';

const farmerService = {
  /**
   * Create a new farmer profile
   * @param {Object} farmerData - Farmer data
   * @returns {Promise<Object>} Created farmer
   */
  createFarmer: async (farmerData) => {
    try {
      const response = await apiClient.post('/farmers', farmerData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get all farmers with pagination
   * @param {Object} params - Query parameters (page, limit, county, verificationStatus)
   * @returns {Promise<Object>} Farmers list with pagination
   */
  getAllFarmers: async (params = {}) => {
    try {
      const response = await apiClient.get('/farmers', { params });
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get farmer by ID
   * @param {String} farmerId - Farmer MongoDB ID
   * @returns {Promise<Object>} Farmer data
   */
  getFarmerById: async (farmerId) => {
    try {
      const response = await apiClient.get(`/farmers/${farmerId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get farmer by Firebase User ID
   * @param {String} userId - Firebase UID
   * @returns {Promise<Object>} Farmer data
   */
  getFarmerByUserId: async (userId) => {
    try {
      const response = await apiClient.get(`/farmers/user/${userId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update farmer profile
   * @param {String} farmerId - Farmer MongoDB ID
   * @param {Object} updates - Fields to update
   * @returns {Promise<Object>} Updated farmer
   */
  updateFarmer: async (farmerId, updates) => {
    try {
      const response = await apiClient.put(`/farmers/${farmerId}`, updates);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update farmer verification status
   * @param {String} farmerId - Farmer MongoDB ID
   * @param {Object} verificationData - Verification details
   * @returns {Promise<Object>} Updated farmer
   */
  verifyFarmer: async (farmerId, verificationData) => {
    try {
      const response = await apiClient.patch(`/farmers/${farmerId}/verify`, verificationData);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete farmer profile
   * @param {String} farmerId - Farmer MongoDB ID
   * @returns {Promise<Object>} Success message
   */
  deleteFarmer: async (farmerId) => {
    try {
      const response = await apiClient.delete(`/farmers/${farmerId}`);
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get farmer statistics
   * @returns {Promise<Object>} Statistics data
   */
  getFarmerStats: async () => {
    try {
      const response = await apiClient.get('/farmers/stats');
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default farmerService;
