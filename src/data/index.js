

//everyday_life
import daily_routine from "./everyday_life/daily_routine";
import shopping from "./everyday_life/shopping";

//grammar
import test_data from "./grammar/test_data";
import formal_questions from "./grammar/formal_questions";
import greetings from "./everyday_life/greetings";
import family from "./everyday_life/family";
import home from "./everyday_life/home";
import cooking from "./everyday_life/cooking";
import restaurants from "./everyday_life/restaurants";
import weather from "./everyday_life/weather";
import hobbies from "./everyday_life/hobbies";
import transport from "./everyday_life/transport";
import health from "./everyday_life/health";
import directions from "./everyday_life/directions";
import school from "./everyday_life/school";


export const lessons = [
test_data,
greetings,
family,
daily_routine,
home,
shopping,
cooking,
restaurants,
weather,
hobbies,
transport,
directions,
health,
school,
formal_questions,
];

export const lessonsById = {
    [test_data.id]: test_data,
    [greetings.id]:greetings,
    [family.id]:family,
    [daily_routine.id]:daily_routine,
    [home.id]:home,
    [shopping.id]:shopping,
    [cooking.id]:cooking,
    [restaurants.id]:restaurants,
    [weather.id]:weather,
    [hobbies.id]:hobbies,
    [transport.id]:transport,
    [directions.id]:directions,
    [health.id]:health,
    [school.id]:school,
    [formal_questions.id]:formal_questions,
}