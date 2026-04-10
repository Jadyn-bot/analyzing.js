


module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};

// Step 5: Require datejs outside the function
require('datejs');

/**
 * Step 1: Create the combineUsers function with rest arguments
 * @param  {...Array} args - An indeterminate amount of arrays containing strings
 */
function combineUsers(...args) {
    
    // Step 2: Initialize the Return Object
    const combinedObject = {
        users: []
    };

    // Step 3: Loop through args to isolate each array
    args.forEach(userArray => {
        // Step 4: Merge arrays using the spread operator
        // We spread the current users and the new array into a new array
        combinedObject.users = [...combinedObject.users, ...userArray];
    });

    // Step 5: Get today's date formatted as M/d/yyyy
    // Date.today() is a helper provided by datejs
    combinedObject.merge_date = Date.today().toString('M/d/yyyy');

    // Step 7: Return the object
    return combinedObject;
}

// Export for Jest testing
module.exports = combineUsers;