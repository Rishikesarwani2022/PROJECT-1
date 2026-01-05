import React from 'react'

const WorkoutSessions = () => {
  return (
    <section className='workout_session'>
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
          <p>Experience our HIIT (High-Intensity Interval Training) — the most effective fat-burning and muscle-toning workout.
Boost your stamina, strength, and endurance with expert trainers guiding you every step of the way.
Perfect for all fitness levels, this session guarantees maximum results in minimum time.</p>
          <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>Join our Exclusive Bootcamps designed to push your limits and unlock your true potential.
Whether it’s a 30-Day Transformation Challenge, Strength Bootcamp, or Cardio Burnout, our programs combine:
Structured workout plans,Nutrition guidance,Group motivation,Progress tracking.</p>
        <div className="bootcamps">
          <div>
            <h4>Weight Loss Bootcamp</h4>
            <p>Duration: 6 weeks <br />Focus: High-Intensity Cardio + Nutrition Guidance <br />Benefits: Burn fat, improve stamina</p>
          </div>
          <div>
            <h4>Strength & Conditioning</h4>
            <p>Duration: 8 weeks <br />Focus: Weight Training + Functional Workouts <br />Benefits: Build muscle, increase power</p>
          </div>
          <div>
            <h4>Yoga & Flexibility</h4>
            <p>Duration: 4 weeks <br />Focus: Mind-body balance, stretching, stress relief <br />Benefits: Flexibility, relaxation, mobility</p>
          </div>
          <div>
            <h4>Athlete Training Camp</h4>
            <p>Duration: 12 weeks <br />Focus: Endurance, agility, performance drills <br />Benefits: Boost athletic skills</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkoutSessions
