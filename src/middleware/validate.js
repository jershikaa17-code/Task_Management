
const {sendError} = require("../utils/response");
function validate(schemas)
{
    return (req, res, next) => {
        const details = [];
        const parsedValues = {};
        for (const key of ["body", "params", "query"]) {
            const schema = schemas[key];
            if (!schema) {
                continue;
 }
else{
            const result = schema.safeParse(req[key]);
}
            if (!result.success) {
                result.error.issues.forEach(issue => {
                    details.push({
                        field: [key, ...issue.path].join("."),
                        message: issue.message
                    });
                });
            } else {
                parsedValues[key] = result.data;
            }
        }
if (details.length > 0)
     {
    return sendError(
                res,
                 400,
                "VALIDATION_ERROR",
                "Invalid input",
                details
            );
        }
        for (const key of Object.keys(parsedValues)) {
            if (key === "query") {
                Object.defineProperty(req, "query", {
                    value: parsedValues.query,
                    writable: true,
                    configurable: true,
                    enumerable: true
                });
            } else {
                req[key] = parsedValues[key];
            }}
        next();
    };
}
module.exports = validate;
