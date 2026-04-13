import passport from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import bcrypt from 'bcrypt';

interface User {
  id: number;
  username: string;
  password: string;
  role:string;
  userId: any;
}

const users: User[] = [];

passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      
      const user = users.find(u => u.username === username);
      if (!user) return done(null, false);

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return done(null, false);

      return done(null, user);
    } catch (err) {
      done(err);
    }
  })
);

passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

passport.deserializeUser((id: number, done) => {
  const user = users.find(u => u.id === id);
  done(null, user || false);
});


export { users, User };