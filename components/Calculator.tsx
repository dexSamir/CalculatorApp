import Button from "@/components/Button";
import { Colors } from "@/utils/Colors";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

const Calculator = () => {
  const [firstValue, setFirstValue] = useState("");
  const [displayValue, setDisplayValue] = useState("0");
  const [operator, setOperator] = useState("");

  const handleInputNumber = (num: string) => {
    if (displayValue === "0") {
      setDisplayValue(num);
    } else {
      setDisplayValue(displayValue + num);
    }
  };

  const handleOperatorInput = (operator: string) => {
    setOperator(operator);
    setFirstValue(displayValue);
    setDisplayValue("0");
  };

  const handleCalculation = () => {
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(displayValue);

    if (operator === "+") {
      setDisplayValue((num1 + num2).toString());
    } else if (operator === "-") {
      setDisplayValue((num1 - num2).toString());
    } else if (operator === "x") {
      setDisplayValue((num1 * num2).toString());
    } else if (operator === "/") {
      setDisplayValue((num1 / num2).toString());
    } else if (operator === "%") {
      setDisplayValue((num1 % num2).toString());
    }

    setOperator("");
    setFirstValue("");
  };

  const handleClear = () => {
    setDisplayValue("0");
    setOperator("");
    setFirstValue("");
  };

  const handleDelete = () => {
    if (displayValue.length === 1) {
      setDisplayValue("0");
    } else {
      setDisplayValue(displayValue.slice(0, -1));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={{ fontSize: 30, fontWeight: "300" }}>
          {firstValue + operator}
        </Text>
        <Text style={{ fontSize: 70, fontWeight: "300" }}>{displayValue}</Text>
      </View>
      <View style={styles.keypad}>
        <Button title="C" type="top" onPress={handleClear} />
        <Button title="Del" type="top" onPress={handleDelete} />
        <Button title="%" type="top" onPress={() => handleOperatorInput("%")} />
        <Button
          title="/"
          type="right"
          onPress={() => handleOperatorInput("/")}
        />
        <Button
          title="7"
          type="number"
          onPress={() => handleInputNumber("7")}
        />
        <Button
          title="8"
          type="number"
          onPress={() => handleInputNumber("8")}
        />
        <Button
          title="9"
          type="number"
          onPress={() => handleInputNumber("9")}
        />
        <Button
          title="x"
          type="right"
          onPress={() => handleOperatorInput("x")}
        />
        <Button
          title="4"
          type="number"
          onPress={() => handleInputNumber("4")}
        />
        <Button
          title="5"
          type="number"
          onPress={() => handleInputNumber("5")}
        />
        <Button
          title="6"
          type="number"
          onPress={() => handleInputNumber("6")}
        />
        <Button
          title="-"
          type="right"
          onPress={() => handleOperatorInput("-")}
        />
        <Button
          title="1"
          type="number"
          onPress={() => handleInputNumber("1")}
        />
        <Button
          title="2"
          type="number"
          onPress={() => handleInputNumber("2")}
        />
        <Button
          title="3"
          type="number"
          onPress={() => handleInputNumber("3")}
        />
        <Button
          title="+"
          type="right"
          onPress={() => handleOperatorInput("+")}
        />
        <Button
          title="0"
          type="number"
          onPress={() => handleInputNumber("0")}
        />
        <Button
          title="00"
          type="number"
          onPress={() => handleInputNumber("00")}
        />
        <Button
          title="."
          type="number"
          onPress={() => handleInputNumber(".")}
        />
        <Button title="=" type="right" onPress={handleCalculation} />
      </View>
    </View>
  );
};
export default Calculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark,
  },
  display: {
    flex: 1,
    backgroundColor: Colors.gray,
    paddingVertical: 20,
    paddingHorizontal: 40,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  keypad: {
    flex: 2,
    backgroundColor: Colors.light,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
    padding: 20,
  },
});
