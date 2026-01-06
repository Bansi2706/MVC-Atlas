const { user } = require("../Models/UserSchema");
const LocalStrategy = require("passport-local").Strategy;

const LocalAuth = (passport) => {

    passport.use(
        new LocalStrategy(
            { usernameField: "name" }, // 🔥 THIS FIXES LOGIN
            async (name, password, done) => {
                try {
                    const result = await user.findOne({ name });

                    if (!result) {
                        return done(null, false);
                    }

                    if (result.password !== password) {
                        return done(null, false);
                    }

                    return done(null, result);
                } catch (err) {
                    return done(err);
                }
            }
        )
    );

    passport.serializeUser((user, done) => {
        done(null, user.id);
    });

    passport.deserializeUser(async (id, done) => {
        const result = await user.findById(id);
        done(null, result);
    });
};

module.exports = { LocalAuth };
