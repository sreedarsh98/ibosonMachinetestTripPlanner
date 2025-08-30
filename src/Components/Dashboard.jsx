import React from 'react'
import LeftMenuList from './LeftMenuList'
import TripCards from './TripCards'
import { Col, Row } from 'reactstrap'


const Dashboard = () => {
  return (
    <>
      <Row >
        <Col md="2">
          <LeftMenuList />
        </Col>
        <Col  md="10">
          <TripCards />
        </Col>
      </Row>

    </>
  )
}

export default Dashboard