import action from 'madness-classics/moods/action';
import backlot from 'madness-classics/moods/backlot';
import casting from 'madness-classics/moods/casting';
import horror from 'madness-classics/moods/horror';
import musical from 'madness-classics/moods/musical';
import noir from 'madness-classics/moods/noir';
import pirate from 'madness-classics/moods/pirate';
import premiere from 'madness-classics/moods/premiere';
import scifi from 'madness-classics/moods/scifi';
import western from 'madness-classics/moods/western';

/**
 * Each set's mood, in the order of the shoot (`venues/index.js`): its
 * light, its sky and reflections, the film it is shot on, its weather and
 * its band. The moods are the engine's, made from the sets' looks.
 */
export const MOODS = [casting, backlot, western, musical, scifi, horror, noir, pirate, action, premiere];
