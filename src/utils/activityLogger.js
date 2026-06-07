const Activity =
require("../models/Activity");

const logActivity =
async (
  workspace,
  user,
  action,
  entityType,
  entityId
) => {

  await Activity.create({
    workspace,
    user,
    action,
    entityType,
    entityId
  });

};

module.exports = logActivity;