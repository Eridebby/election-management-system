export default {
  GET_PROFILE: 'GET /look/profile',
  GET_COUNTRIES: 'GET /location/countries/',
  GET_STATES: 'GET /location/states/:countryId/',
  GET_COUNTIES: 'GET /location/counties/:stateId/',
  GET_DOWNLINKS: 'GET /affliate/{uuid}/downlinks/'
} as const