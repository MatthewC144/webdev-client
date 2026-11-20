import Environment from "./Environment";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithRemoteObjects from "./WorkingWithRemoteObjects";
import WorkingWithRemoteArrays from "./WorkingWithRemoteArrays";
import HttpClient from "./HttpClient";
import WorkingWithRemoteObjectsAsync from "./WorkingWithRemoteObjectsAsync";
import WorkingWithRemoteArraysAsync from "./WorkingWithRemoteArraysAsync";
import HelloRoute from "./HelloRoute";
import CalculatorNextWebApiClient from "./Calculator";

export default function Lab5() {
  return (
    <div id="wd-lab5">
      <h2>Lab 5</h2>
      <Environment />
      <hr className="my-4" />
      <PathParameters />
      <hr className="my-4" />
      <QueryParameters />
      <hr className="my-4" />
      <WorkingWithRemoteObjects />
      <hr className="my-4" />
      <WorkingWithRemoteArrays />
      <hr className="my-4" />
      <HttpClient />
      <hr className="my-4" />
      <WorkingWithRemoteObjectsAsync />
      <hr className="my-4" />
      <WorkingWithRemoteArraysAsync />
      <hr className="my-4" />
      <HelloRoute />
      <hr className="my-4" />
      <CalculatorNextWebApiClient />
    </div>
  );
}
