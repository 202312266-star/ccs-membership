/**
 * Organization constants
 */

export const ORGANIZATIONS = [
  {
    id: 'elites',
    name: 'ELITES',
    fullName: 'BSIT Student Organization',
    program: 'BSIT',
    membershipFee: 100,
  },
  {
    id: 'specs',
    name: 'SPECS',
    fullName: 'BSCS Student Organization',
    program: 'BSCS',
    membershipFee: 100,
  },
  {
    id: 'images',
    name: 'IMAGES',
    fullName: 'BSEMC Student Organization',
    program: 'BSEMC',
    membershipFee: 100,
  },
  {
    id: 'student-council',
    name: 'Student Council',
    fullName: 'CCS Student Council',
    program: 'All',
    membershipFee: 50,
  },
];

/**
 * Get organization by name
 */
export function getOrganizationByName(name) {
  return ORGANIZATIONS.find(org => 
    org.name.toLowerCase() === name.toLowerCase()
  );
}

/**
 * Get organizations by program
 */
export function getOrganizationsByProgram(program) {
  return ORGANIZATIONS.filter(org => 
    org.program === program || org.program === 'All'
  );
}
