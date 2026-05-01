import Rewards from "./Rewards";

export default function About({ openOnClick, allPledges }) {
  return (
    <div className="about-project-main-container">
      <div className="about-text-container">
        <h3 className="text-4">About this project</h3>
        <p className="text-6-regular text-my-gray-500">
          The Mastercraft Bamboo Monitor Riser is a sturdy and stylish platform
          that elevates your screen to a more comfortable viewing height.
          Placing your monitor at eye level has the potential to improve your
          posture and make you more comfortable while at work, helping you stay
          focused on the task at hand. <br></br>
          <br></br>Featuring artisan craftsmanship, the simplicity of design
          creates extra desk space below your computer to allow notepads, pens,
          and USB sticks to be stored under the stand.
        </p>
      </div>
      <div className="rewards-container">
        <Rewards
          rewardTitle={"Bamboo Stand"}
          pledgeAmount={"$25"}
          description={
            "You get an ergonomic stand made of natural bamboo. You've helped us launch our promotional campaign, and you’ll be added to a special Backer member list."
          }
          daysLeft={"101"}
          rewardActive={true}
          openModal={openOnClick}
        />
        <Rewards
          rewardTitle={"Black Edition Stand"}
          pledgeAmount={"$75"}
          description={
            "You get a Black Special Edition computer stand and a personal thank you. You’ll be added to our Backer member list. Shipping is included."
          }
          daysLeft={"64"}
          rewardActive={true}
          openModal={openOnClick}
        />
        <Rewards
          rewardTitle={"Mahogany Special Edition"}
          pledgeAmount={"$200"}
          description={
            "You get two Special Edition Mahogany stands, a Backer T-Shirt, and a personal thank you. You’ll be added to our Backer member list.  Shipping is included."
          }
          daysLeft={"0"}
          rewardActive={false}
          openModal={openOnClick}
        />
      </div>
    </div>
  );
}
