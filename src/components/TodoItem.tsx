import React, { FC } from "react";
import styled from "@emotion/styled";

export const Wrapper = styled.label`
  display: flex;
  align-items: center;
  width: 100%;
  border-radius: 4px;
  margin-bottom: 8px;
  padding: 16px;
  background: white;
  font-weight: 400;
  font-size: 14px;
  cursor: pointer;
  gap: 8px;
`;

/**
 * Adjust styles for the label if the Label is checked.
 *
 * Either changing the color or making it strike through,
 * any style of your choice as long as it's dynamic
 */
const Label = styled.span<{ checked: boolean }>`
  font-size: 20px;
  margin: 0px;
  flex: 1 0;
`;

const Checkbox = styled.input`
  width: 16px;
  height: 16px;
`;

export interface TodoItemProps {
  id: string;
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export const TodoItem: FC<TodoItemProps> = ({
  id,
  label,
  checked = false,
  onChange,
}) => {
  return (
    <Wrapper>
      <Checkbox
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <Label checked={checked}>{label}</Label>
    </Wrapper>
  );
};
