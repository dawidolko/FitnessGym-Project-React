/* Memberships side by side as one table that also reads well on a phone. */
import { PLANS, ROWS } from "../data/plans";
import Icon from "./Icon";

const Cell = ({ value }) =>
  value === true ? (
    <>
      <Icon name="check" />
      <span className="sr">Included</span>
    </>
  ) : value === false ? (
    <>
      <span aria-hidden="true">–</span>
      <span className="sr">Not included</span>
    </>
  ) : (
    value
  );

export default function Plans() {
  return (
    <div className="plans">
      <table>
        <caption className="sr">What the three example memberships include</caption>
        <thead>
          <tr>
            <td />
            {PLANS.map((plan) => (
              <th scope="col" key={plan.id}>
                {plan.name}
                <span className="plans__price">
                  ${plan.price}
                  <small> a month</small>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([name, values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((value, index) => (
                <td key={PLANS[index].id}>
                  <Cell value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">Example prices. FitnessGym is a demonstration, so nobody can join and nothing is charged.</p>
    </div>
  );
}
