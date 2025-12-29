export const authorizeSuperadmin = (req, res, next) => {
    if (req.admin && req.admin.role === 'superadmin') {
        next();
    } else {
        res.status(403).json({ message: 'Forbidden: Only superadmins allowed' });
    }
};
