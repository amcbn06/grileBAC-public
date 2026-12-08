#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("back.in");
int n, x[10], nr;

int valid(int k)                        // x[k] trebuie sa fie diferit de x[1..k-1]
{
    for (int i = 1; i < k; i++)
        if (x[i] == x[k]) return 0;
    return 1;
}

void afisare()
{
    nr++;
    for (int i = 1; i <= n; i++) cout << x[i] << " ";
    cout << "\n";
}

void back(int k)                        // se alege x[k]; x[1..k-1] sunt deja alese si corecte
{
    for (int v = 1; v <= n; v++)
    {
        x[k] = v;
        if (valid(k))
        {
            if (k == n) afisare();      // solutie completa
            else back(k + 1);
        }
    }
}

int main()
{
    fin >> n;                           // 1 <= n <= 7
    back(1);
    cout << "total: " << nr << "\n";
    return 0;
}
