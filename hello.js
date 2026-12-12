function getServiceStatus(serviceName){
    return `${serviceName} is currently unavailable`
};

console.log(getServiceStatus("Authentication API"));
console.log(getServiceStatus("Accounts API"));